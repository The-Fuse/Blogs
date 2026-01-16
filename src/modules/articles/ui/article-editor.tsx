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
        <div className="flex flex-col h-[calc(100vh-6rem)] -mt-12 -mx-12 overflow-hidden bg-background">
            {/* Minimal Floating Header */}
            <header className={cn(
                "flex items-center justify-between px-6 py-3 bg-background/70 backdrop-blur-xl border-b border-border/20 transition-all duration-300",
                isFocused && !showPreview && "opacity-30 hover:opacity-100"
            )}>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => router.push("/admin/articles")}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <h1 className="text-sm font-medium truncate max-w-[200px] text-muted-foreground">
                            {title || "Untitled"}
                        </h1>
                        <Badge variant={status === "PUBLISHED" ? "default" : "secondary"} className="h-5 text-[10px]">
                            {status}
                        </Badge>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPreview(!showPreview)}
                        className="h-8 px-3 text-xs"
                    >
                        {showPreview ? <><Edit2 className="mr-1.5 h-3.5 w-3.5" /> Edit</> : <><Eye className="mr-1.5 h-3.5 w-3.5" /> Preview</>}
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSave("DRAFT")}
                        disabled={isServing}
                        className="h-8 px-3 text-xs"
                    >
                        Save Draft
                    </Button>
                    <Button
                        size="sm"
                        onClick={() => onSave("PUBLISHED")}
                        disabled={isServing}
                        className="h-8 px-4 text-xs bg-foreground text-background hover:bg-foreground/90"
                    >
                        {isServing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : (status === "PUBLISHED" ? "Update" : "Publish")}
                    </Button>
                </div>
            </header>

            <Form {...form}>
                <main className="flex-1 overflow-hidden relative">
                    <div className="h-full flex">
                        {/* Editor Canvas */}
                        <div className={cn(
                            "flex-1 overflow-y-auto px-6 md:px-12 py-12 scroll-smooth",
                            showPreview && "hidden md:block border-r border-border/10"
                        )}>
                            <div className="max-w-2xl mx-auto space-y-8">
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
                                                    className="w-full resize-none bg-transparent text-3xl md:text-4xl font-semibold tracking-tight placeholder:text-muted-foreground/40 focus:outline-none leading-tight"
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
                                                    className="w-full resize-none bg-transparent text-lg text-muted-foreground leading-relaxed focus:outline-none"
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />

                                <div className="space-y-4 pt-6 border-t border-border/10">
                                    <EditorToolbar onInsert={handleInsert} />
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
                                                        className="w-full resize-none bg-transparent text-base leading-relaxed focus:outline-none min-h-[600px] text-foreground/90"
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Preview Canvas */}
                        <AnimatePresence>
                            {showPreview && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex-1 overflow-y-auto bg-secondary/5 px-6 md:px-12 py-12"
                                >
                                    <div className="max-w-2xl mx-auto prose dark:prose-invert">
                                        <div className="mb-10 space-y-6 not-prose">
                                            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
                                                {title || "Untitled"}
                                            </h1>
                                            {form.watch("excerpt") && (
                                                <p className="text-lg text-muted-foreground leading-relaxed">
                                                    {form.watch("excerpt")}
                                                </p>
                                            )}
                                        </div>
                                        <div className="border-t border-border/10 pt-8">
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

