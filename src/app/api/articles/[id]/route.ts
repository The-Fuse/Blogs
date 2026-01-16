import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { ArticleService } from "@/modules/articles/service/article.service";
import { UpdateArticleSchema } from "@/modules/articles/domain/article";

const articleService = new ArticleService();

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params
    const article = await articleService.getArticleById(id);
    if (!article) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(article);
}

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await context.params
        const json = await req.json();
        const body = UpdateArticleSchema.parse(json);
        const article = await articleService.updateArticle(id, body);
        return NextResponse.json(article);
    } catch (error) {
        return NextResponse.json({ error: "Invalid request", details: error }, { status: 400 });
    }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params
    await articleService.deleteArticle(id);
    return NextResponse.json({ success: true });
}
