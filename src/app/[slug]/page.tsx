import { ArticleService } from "@/modules/articles/service/article.service";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { Metadata } from 'next';
import { extractFirstImage } from "@/lib/utils";
import { ReadingProgress } from "@/components/reading-progress";
import { ModeToggle } from "@/components/mode-toggle";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/ui/avatar";
import { Separator } from "@/ui/separator";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

const articleService = new ArticleService();

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata(
    props: Props
): Promise<Metadata> {
    const params = await props.params;
    const article = await articleService.getArticleBySlug(params.slug);

    if (!article) {
        return { title: 'Article Not Found' }
    }

    return {
        title: article.title,
        description: article.excerpt || article.title,
        openGraph: {
            title: article.title,
            description: article.excerpt || undefined,
            type: 'article',
            publishedTime: article.publishedAt?.toISOString(),
        }
    }
}

export default async function ArticlePage(props: Props) {
    const params = await props.params;
    const article = await articleService.getArticleBySlug(params.slug);

    if (!article || article.status !== "PUBLISHED") {
        notFound();
    }

    const coverImage = extractFirstImage(article.content);

    return (
        <div className="min-h-screen bg-background selection:bg-primary/5">
            <ReadingProgress />

            {/* Minimal header */}
            <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/20">
                <div className="container max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
                    <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        ← Back
                    </Link>
                    <ModeToggle />
                </div>
            </header>

            <main className="pt-16 pb-32">
                <article className="container max-w-3xl mx-auto px-4 md:px-6">
                    {/* Article Header */}
                    <header className="space-y-4 pb-6 mb-6 border-b border-border/10">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
                            {article.title}
                        </h1>

                        {article.excerpt && (
                            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                                {article.excerpt}
                            </p>
                        )}

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{Math.ceil(article.content.split(" ").length / 200)} min read</span>
                        </div>
                    </header>

                    {/* Article Content */}
                    <div className="prose prose-lg dark:prose-invert max-w-none
                    prose-headings:font-semibold
                    prose-headings:tracking-tight
                    prose-h2:text-3xl
                    prose-h2:mt-12
                    prose-h2:mb-6
                    prose-h3:text-2xl
                    prose-h3:mt-8
                    prose-h3:mb-4
                    prose-p:leading-relaxed
                    prose-p:text-foreground/85
                    prose-p:mb-6
                    prose-a:text-foreground
                    prose-a:underline
                    prose-a:decoration-border
                    prose-a:underline-offset-4
                    prose-a:hover:decoration-foreground
                    prose-blockquote:border-l-2
                    prose-blockquote:border-border
                    prose-blockquote:pl-6
                    prose-blockquote:italic
                    prose-blockquote:text-muted-foreground
                    prose-code:text-foreground
                    prose-code:bg-secondary/50
                    prose-code:px-1.5
                    prose-code:py-0.5
                    prose-code:rounded
                    prose-code:before:content-none
                    prose-code:after:content-none
                    prose-pre:bg-secondary/30
                    prose-pre:border
                    prose-pre:border-border/30
                    prose-img:rounded-lg
                    prose-img:my-8
                ">
                        <ReactMarkdown>
                            {article.content}
                        </ReactMarkdown>
                    </div>

                    <footer className="mt-24 pt-12 border-t border-border/10">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground hover:text-primary border border-border/30 rounded-lg hover:bg-secondary/30 transition-all"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to home
                        </Link>
                    </footer>
                </article>
            </main>
        </div>
    );
}
