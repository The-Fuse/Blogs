"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useRouter } from "next/navigation"
import { useState, useRef } from "react"
import ReactMarkdown from "react-markdown"
import TextareaAutosize from "react-textarea-autosize"

import { Button } from "@/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/ui/form"
import { Badge } from "@/ui/badge"
import { CreateArticleSchema, Article } from "@/modules/articles/domain/article"
import { EditorToolbar } from "./editor-toolbar"
import { Loader2, ArrowLeft, Eye, Edit2, Share2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const formSchema = CreateArticleSchema.extend({
    slug: z.string().optional().or(z.literal("")),
    status: z.enum(["DRAFT", "PUBLISHED"]),
})

interface ArticleEditorProps {
    article?: Article
}

export function ArticleEditor({ article }: ArticleEditorProps) {
    const router = useRouter()
    const isEditing = !!article
    const [isServing, setIsServing] = useState(false)
    const [showPreview, setShowPreview] = useState(false)
    const [isFocused, setIsFocused] = useState(false)

    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: article?.title || "",
            slug: article?.slug || "",
            content: article?.content || "",
            excerpt: article?.excerpt || "",
            status: article?.status || "DRAFT",
        },
    })

    const content = form.watch("content")
    const title = form.watch("title")
    const status = form.watch("status")

    const handleInsert = (prefix: string, suffix: string = "") => {
        const textarea = textareaRef.current
        if (!textarea) return

        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const text = textarea.value
        const before = text.substring(0, start)
        const selection = text.substring(start, end)
        const after = text.substring(end)

        const newText = before + prefix + selection + suffix + after

        form.setValue("content", newText, { shouldDirty: true })

        setTimeout(() => {
            textarea.focus()
            textarea.setSelectionRange(start + prefix.length, end + prefix.length)
        }, 0)
    }

    async function onSave(targetStatus: "DRAFT" | "PUBLISHED") {
        setIsServing(true)
        const values = form.getValues()
        const payload = { ...values, status: targetStatus }
        const url = isEditing ? `/api/articles/${article.id}` : "/api/articles"
        const method = isEditing ? "PUT" : "POST"

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })
            if (!res.ok) throw new Error("Failed to save article")
            const savedArticle = await res.json()
            if (!isEditing) {
                router.replace(`/admin/articles/${savedArticle.id}`)
            } else {
                router.refresh()
                form.setValue("status", targetStatus)
            }
        } catch (error) {
            console.error(error)
            alert("Something went wrong saving the article")
        } finally {
            setIsServing(false)
        }
    }

    return (
        <div className="flex flex-col h-screen fixed inset-0 lg:left-64 top-14 lg:top-0 overflow-hidden bg-background z-30">
            {/* Minimal Floating Header - Mobile Responsive */}
            <header className={cn(
                "flex items-center justify-between px-3 md:px-6 py-2.5 md:py-3 bg-background/95 backdrop-blur-xl border-b border-border/20 transition-all duration-300 flex-shrink-0",
                isFocused && !showPreview && "md:opacity-30 md:hover:opacity-100"
            )}>
                <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 md:h-8 md:w-8 flex-shrink-0" onClick={() => router.push("/admin/articles")}>
                        <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
                    </Button>
                    <div className="flex items-center gap-1.5 md:gap-2 min-w-0">
                        <h1 className="text-xs md:text-sm font-medium truncate max-w-[100px] md:max-w-[200px] text-muted-foreground">
                            {title || "Untitled"}
                        </h1>
                        <Badge variant={status === "PUBLISHED" ? "default" : "secondary"} className="h-4 md:h-5 text-[9px] md:text-[10px] px-1.5 md:px-2">
                            {status}
                        </Badge>
                    </div>
                </div>

                <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPreview(!showPreview)}
                        className="h-7 px-2 md:h-8 md:px-3 text-[10px] md:text-xs"
                    >
                        {showPreview ? (
                            <>
                                <Edit2 className="h-3 w-3 md:h-3.5 md:w-3.5 md:mr-1.5" />
                                <span className="hidden md:inline">Edit</span>
                            </>
                        ) : (
                            <>
                                <Eye className="h-3 w-3 md:h-3.5 md:w-3.5 md:mr-1.5" />
                                <span className="hidden md:inline">Preview</span>
                            </>
                        )}
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSave("DRAFT")}
                        disabled={isServing}
                        className="hidden sm:inline-flex h-7 px-2 md:h-8 md:px-3 text-[10px] md:text-xs"
                    >
                        Draft
                    </Button>
                    <Button
                        size="sm"
                        onClick={() => onSave("PUBLISHED")}
                        disabled={isServing}
                        className="h-7 px-3 md:h-8 md:px-4 text-[10px] md:text-xs bg-foreground text-background hover:bg-foreground/90"
                    >
                        {isServing ? <Loader2 className="h-3 w-3 md:h-3.5 md:w-3.5 animate-spin" /> : (status === "PUBLISHED" ? "Update" : "Publish")}
                    </Button>
                </div>
            </header>

            <Form {...form}>
                <main className="flex-1 overflow-hidden relative">
                    <div className="h-full flex">
                        {/* Editor Canvas - Mobile Responsive */}
                        <div className={cn(
                            "flex-1 flex flex-col min-h-0",
                            showPreview && "hidden md:flex border-r border-border/10"
                        )}>
                            {/* Sticky Toolbar */}
                            <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-xl border-b border-border/20 px-4 md:px-6 lg:px-12 flex-shrink-0">
                                <div className="max-w-2xl mx-auto">
                                    <EditorToolbar onInsert={handleInsert} />
                                </div>
                            </div>

                            {/* Scrollable Content Area */}
                            <div className="flex-1 overflow-y-auto px-4 md:px-6 lg:px-12 pt-8 pb-20 scroll-smooth">
                                <div className="max-w-2xl mx-auto space-y-6 md:space-y-8">
                                    <FormField
                                        control={form.control}
                                        name="title"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <TextareaAutosize
                                                        {...field}
                                                        value={field.value || ""}
                                                        onFocus={() => setIsFocused(true)}
                                                        onBlur={() => setIsFocused(false)}
                                                        placeholder="Article title"
                                                        className="w-full resize-none bg-transparent text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight placeholder:text-muted-foreground/40 focus:outline-none leading-tight"
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="excerpt"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <TextareaAutosize
                                                        {...field}
                                                        value={field.value || ""}
                                                        onFocus={() => setIsFocused(true)}
                                                        onBlur={() => setIsFocused(false)}
                                                        placeholder="Brief description..."
                                                        className="w-full resize-none bg-transparent text-base md:text-lg text-muted-foreground leading-relaxed focus:outline-none"
                                                    />
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />

                                    <div className="space-y-3 md:space-y-4 pt-4 md:pt-6 border-t border-border/10">
                                        <FormField
                                            control={form.control}
                                            name="content"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <TextareaAutosize
                                                            {...field}
                                                            value={field.value || ""}
                                                            ref={(e) => {
                                                                field.ref(e);
                                                                (textareaRef as any).current = e;
                                                            }}
                                                            onFocus={() => setIsFocused(true)}
                                                            onBlur={() => setIsFocused(false)}
                                                            placeholder="Start writing..."
                                                            className="w-full resize-none bg-transparent text-sm md:text-base leading-relaxed focus:outline-none min-h-[400px] md:min-h-[600px] text-foreground/90"
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Preview Canvas - Mobile Responsive */}
                        <AnimatePresence>
                            {showPreview && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex-1 overflow-y-auto bg-secondary/5 px-4 md:px-6 lg:px-12 py-6 md:py-12"
                                >
                                    <div className="max-w-2xl mx-auto prose prose-sm md:prose-lg dark:prose-invert">
                                        <div className="mb-8 md:mb-10 space-y-4 md:space-y-6 not-prose">
                                            <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
                                                {title || "Untitled"}
                                            </h1>
                                            {form.watch("excerpt") && (
                                                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                                                    {form.watch("excerpt")}
                                                </p>
                                            )}
                                        </div>
                                        <div className="border-t border-border/10 pt-6 md:pt-8">
                                            <ReactMarkdown>{content}</ReactMarkdown>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </main>
            </Form>
        </div>
    )
}

