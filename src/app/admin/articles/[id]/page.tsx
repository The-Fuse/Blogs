import { ArticleEditor } from "@/modules/articles/ui/article-editor";
import { ArticleService } from "@/modules/articles/service/article.service";
import { notFound } from "next/navigation";

const articleService = new ArticleService();

export default async function EditArticlePage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params; // Next.js 15: params is a promise
    const article = await articleService.getArticleById(params.id);

    if (!article) {
        notFound();
    }

    return <ArticleEditor article={article} />;
}
