"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { format } from "date-fns"
import { Article } from "@/modules/articles/domain/article"
import { extractFirstImage } from "@/lib/utils"

interface ArticleGridProps {
    articles: Article[]
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.03,
        }
    }
}

const item = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            duration: 0.2,
        }
    }
}

export function ArticleGrid({ articles }: ArticleGridProps) {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-10 md:gap-12 sm:grid-cols-2 lg:grid-cols-3"
        >
            {articles.map((article) => {
                const coverImage = extractFirstImage(article.content)

                return (
                    <motion.article
                        key={article.id}
                        variants={item}
                        className="group"
                    >
                        <Link href={`/${article.slug}`} className="block space-y-4">
                            {/* Image */}
                            {coverImage && (
                                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-secondary/10">
                                    <img
                                        src={coverImage}
                                        alt={article.title}
                                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            )}

                            {/* Content */}
                            <div className="space-y-2">
                                {article.publishedAt && (
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <time dateTime={article.publishedAt.toISOString()}>
                                            {format(new Date(article.publishedAt), "MMM d, yyyy")}
                                        </time>
                                    </div>
                                )}

                                <h3 className="text-lg md:text-xl font-medium leading-tight tracking-tight group-hover:text-muted-foreground transition-colors duration-300">
                                    {article.title}
                                </h3>

                                {article.excerpt && (
                                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                        {article.excerpt}
                                    </p>
                                )}
                            </div>
                        </Link>
                    </motion.article>
                )
            })}
        </motion.div>
    )
}

