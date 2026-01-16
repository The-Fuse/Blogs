import { ArticleService } from "@/modules/articles/service/article.service";
import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { extractFirstImage } from "@/lib/utils";
import { FeaturedArticle } from "@/components/featured-article";
import { ArticleGrid } from "@/components/article-grid";
import { Newsletter } from "@/components/newsletter";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

const articleService = new ArticleService();

export default async function Home() {
  const articles = await articleService.getPublishedArticles();

  const featuredArticle = articles.length > 0 ? articles[0] : null;
  const gridArticles = articles.slice(1);
  const featuredImage = featuredArticle ? extractFirstImage(featuredArticle.content) : null;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/5">
      {/* Ultra-minimal floating header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/30">
        <div className="container max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-3xl font-serif italic font-light text-foreground hover:opacity-70 transition-opacity">
            R
          </Link>
          <ModeToggle />
        </div>
      </header>

      <main className="pt-20 pb-32">
        <div className="container max-w-6xl mx-auto px-4 md:px-6">
          {/* Hero Section */}
          {featuredArticle && (
            <section className="pt-12 pb-20">
              <FeaturedArticle article={featuredArticle} image={featuredImage} />
            </section>
          )}

          {/* Articles Grid */}
          <section className="space-y-10">
            <div className="flex items-end justify-between pb-6 border-b border-border/20">
              <div>
                <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground/90">Latest</h2>
              </div>
            </div>

            {gridArticles.length > 0 ? (
              <ArticleGrid articles={gridArticles} />
            ) : (
              !featuredArticle && (
                <div className="text-center py-24 border border-dashed border-border/20 rounded-xl">
                  <h3 className="text-lg text-muted-foreground">No articles yet</h3>
                  <p className="mt-1 text-sm text-muted-foreground/60">Check back soon</p>
                </div>
              )
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-border/20 py-8">
        <div className="container max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </div>
  );
}


