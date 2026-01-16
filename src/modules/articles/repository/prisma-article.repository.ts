import prisma from "@/db";
import { IArticleRepository } from "./article.repository";
import { Article, ArticleStatus, CreateArticleDTO, UpdateArticleDTO } from "../domain/article";
import { Article as PrismaArticle, ArticleStatus as PrismaArticleStatus } from "@prisma/client";

export class PrismaArticleRepository implements IArticleRepository {
    private mapToDomain(prismaArticle: PrismaArticle): Article {
        return {
            ...prismaArticle,
            status: prismaArticle.status as ArticleStatus, // Cast compatible enums
        };
    }

    async findAll(): Promise<Article[]> {
        const articles = await prisma.article.findMany({
            orderBy: { createdAt: "desc" },
        });
        return articles.map(this.mapToDomain);
    }

    async findById(id: string): Promise<Article | null> {
        const article = await prisma.article.findUnique({ where: { id } });
        return article ? this.mapToDomain(article) : null;
    }

    async findBySlug(slug: string): Promise<Article | null> {
        const article = await prisma.article.findUnique({ where: { slug } });
        return article ? this.mapToDomain(article) : null;
    }

    async create(data: CreateArticleDTO): Promise<Article> {
        if (!data.slug) {
            throw new Error("Slug is required for article creation");
        }

        const article = await prisma.article.create({
            data: {
                ...data,
                slug: data.slug, // Explicitly set asserted slug
                status: data.status ? (data.status as PrismaArticleStatus) : PrismaArticleStatus.DRAFT,
                publishedAt: data.publishedAt ?? null,
            },
        });
        return this.mapToDomain(article);
    }

    async update(id: string, data: UpdateArticleDTO): Promise<Article> {
        const article = await prisma.article.update({
            where: { id },
            data: {
                ...data,
                status: data.status ? (data.status as PrismaArticleStatus) : undefined,
            },
        });
        return this.mapToDomain(article);
    }

    async delete(id: string): Promise<void> {
        await prisma.article.delete({ where: { id } });
    }

    async findPublished(): Promise<Article[]> {
        const articles = await prisma.article.findMany({
            where: { status: PrismaArticleStatus.PUBLISHED },
            orderBy: { publishedAt: "desc" },
        });
        return articles.map(this.mapToDomain);
    }
}
