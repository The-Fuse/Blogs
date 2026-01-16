"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Article } from "@/modules/articles/domain/article"
import { format } from "date-fns"
import { ArrowRight } from "lucide-react"

interface FeaturedArticleProps {
    article: Article
    image: string | null
}

export function FeaturedArticle({ article, image }: FeaturedArticleProps) {
    return (
        <Link href={`/${article.slug}`}>
            <motion.article
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="group"
            >
                <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Image Section */}
                    {image && (
                        <div className="lg:col-span-2">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary/10">
                                <img
                                    src={image}
                                    alt={article.title}
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    )}

                    {/* Content Section */}
                    <div className={`flex flex-col justify-center space-y-6 ${image ? 'lg:col-span-3' : 'lg:col-span-5'}`}>
                        <div className="space-y-4">
                            {article.publishedAt && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <time dateTime={article.publishedAt.toISOString()}>
                                        {format(new Date(article.publishedAt), "MMM d, yyyy")}
                                    </time>
                                </div>
                            )}

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight group-hover:text-muted-foreground transition-colors duration-300">
                                {article.title}
                            </h2>

                            {article.excerpt && (
                                <p className="text-base md:text-lg text-muted-foreground leading-relaxed line-clamp-2">
                                    {article.excerpt}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                            <span>Read more</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                    </div>
                </div>
            </motion.article>
        </Link>
    )
}
