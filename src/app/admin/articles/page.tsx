import { ArticleList } from "@/modules/articles/ui/article-list";
import { Button } from "@/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function ArticlesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Articles</h2>
                <Button asChild>
                    <Link href="/admin/articles/new">
                        <Plus className="mr-2 h-4 w-4" /> Create Article
                    </Link>
                </Button>
            </div>
            <ArticleList />
        </div>
    );
}
