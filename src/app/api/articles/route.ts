import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { ArticleService } from "@/modules/articles/service/article.service";
import { CreateArticleSchema } from "@/modules/articles/domain/article";

const articleService = new ArticleService();

export async function GET() {
    const session = await getServerSession(authOptions);

    // If no session, maybe return only published? 
    // Requirement says "Admin Dashboard ... Article preview". 
    // Let's assume /api/articles is for Admin Dashboard (all articles).
    // Public pages will verify in Server Components.

    if (!session || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const articles = await articleService.getAllArticles();
    return NextResponse.json(articles);
}

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const json = await req.json();
        const body = CreateArticleSchema.parse(json);
        const article = await articleService.createArticle(body);
        return NextResponse.json(article);
    } catch (error) {
        return NextResponse.json({ error: "Invalid request", details: error }, { status: 400 });
    }
}
