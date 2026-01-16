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
        <div className="space-y-4">
            {articles.map((article) => (
                <div
                    key={article.id}
                    className="group bg-background border border-border/40 hover:border-border transition-all duration-300 rounded-[2rem] p-6 flex items-center gap-6"
                >
                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                        <FileText className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold tracking-tight truncate">
                            {article.title}
                        </h3>
                        <div className="flex items-center gap-4 mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="w-3 h-3" />
                                {format(new Date(article.createdAt), "MMM d, yyyy")}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-border" />
                            <Badge
                                variant={article.status === "PUBLISHED" ? "default" : "secondary"}
                                className="rounded-full px-3 py-0 scale-90"
                            >
                                {article.status}
                            </Badge>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="secondary"
                            className="rounded-full px-6 h-10 font-bold text-[10px] uppercase tracking-widest hidden md:flex"
                            onClick={() => router.push(`/admin/articles/${article.id}`)}
                        >
                            <Edit className="w-3 h-3 mr-2" />
                            Edit
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="rounded-full w-10 h-10">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-2xl p-2">
                                <DropdownMenuItem
                                    className="rounded-xl flex items-center gap-2 md:hidden"
                                    onClick={() => router.push(`/admin/articles/${article.id}`)}
                                >
                                    <Edit className="h-4 w-4" /> Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    className="rounded-xl flex items-center gap-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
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
                <div className="text-center py-20 border-2 border-dashed border-border/40 rounded-[2.5rem]">
                    <h3 className="font-serif text-xl text-muted-foreground italic">No articles in the studio...</h3>
                    <p className="mt-2 text-sm text-muted-foreground/60">Start writing your first dispatch today.</p>
                </div>
            )}
        </div>
    )
}

