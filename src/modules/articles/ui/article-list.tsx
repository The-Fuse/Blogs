"use client"

import { useEffect, useState } from "react"
import { Article } from "@/modules/articles/domain/article"
import { Badge } from "@/ui/badge"
import { Button } from "@/ui/button"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { Edit, Trash, FileText, Calendar, MoreHorizontal } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/ui/dropdown-menu"

export function ArticleList() {
    const [articles, setArticles] = useState<Article[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        fetch("/api/articles")
            .then((res) => res.json())
            .then((data) => {
                setArticles(data)
                setLoading(false)
            })
            .catch((err) => {
                console.error("Failed to load articles", err)
                setLoading(false)
            })
    }, [])

    const deleteArticle = async (id: string) => {
        if (!confirm("Are you sure? This action cannot be undone.")) return;
        await fetch(`/api/articles/${id}`, { method: "DELETE" });
        setArticles(articles.filter(a => a.id !== id));
    }

    if (loading) {
        return (
            <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-24 bg-secondary/20 rounded-3xl animate-pulse" />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-3 md:space-y-4">
            {articles.map((article) => (
                <div
                    key={article.id}
                    className="group bg-background border border-border/40 hover:border-border transition-all duration-300 rounded-xl md:rounded-2xl p-3 md:p-6 flex flex-col sm:flex-row sm:items-center gap-3 md:gap-6"
                >
                    <div className="hidden sm:flex w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-secondary items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 flex-shrink-0">
                        <FileText className="w-4 h-4 md:w-5 md:h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <h3 className="text-base md:text-lg font-bold tracking-tight line-clamp-2 sm:truncate">
                            {article.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-1.5 md:mt-1 text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            <span className="flex items-center gap-1 md:gap-1.5">
                                <Calendar className="w-3 h-3" />
                                <span className="hidden sm:inline">{format(new Date(article.createdAt), "MMM d, yyyy")}</span>
                                <span className="sm:hidden">{format(new Date(article.createdAt), "MMM d")}</span>
                            </span>
                            <span className="w-1 h-1 rounded-full bg-border hidden sm:inline-block" />
                            <Badge
                                variant={article.status === "PUBLISHED" ? "default" : "secondary"}
                                className="rounded-full px-2 md:px-3 py-0 text-[8px] md:text-[9px] h-4 md:h-5"
                            >
                                {article.status}
                            </Badge>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:flex-shrink-0">
                        <Button
                            variant="secondary"
                            size="sm"
                            className="rounded-lg md:rounded-full px-4 md:px-6 h-8 md:h-10 font-bold text-[9px] md:text-[10px] uppercase tracking-wider flex-1 sm:flex-auto"
                            onClick={() => router.push(`/admin/articles/${article.id}`)}
                        >
                            <Edit className="w-3 h-3 mr-1.5 md:mr-2" />
                            Edit
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="rounded-lg md:rounded-full w-8 h-8 md:w-10 md:h-10 flex-shrink-0">
                                    <MoreHorizontal className="h-3.5 w-3.5 md:h-4 md:w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-xl p-2">
                                <DropdownMenuItem
                                    className="rounded-lg flex items-center gap-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
                                    onClick={() => deleteArticle(article.id)}
                                >
                                    <Trash className="h-4 w-4" /> Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            ))}

            {articles.length === 0 && (
                <div className="text-center py-16 md:py-20 border-2 border-dashed border-border/40 rounded-xl md:rounded-2xl">
                    <h3 className="text-base md:text-xl text-muted-foreground">No articles yet</h3>
                    <p className="mt-2 text-xs md:text-sm text-muted-foreground/60">Start writing your first article</p>
                </div>
            )}
        </div>
    )
}

