import { IArticleRepository } from "../repository/article.repository";
import { PrismaArticleRepository } from "../repository/prisma-article.repository";
import { CreateArticleDTO, UpdateArticleDTO, Article } from "../domain/article";
import slugify from "slugify";

export class ArticleService {
    private repository: IArticleRepository;

    constructor(repository: IArticleRepository = new PrismaArticleRepository()) {
        this.repository = repository;
    }

    async getAllArticles(): Promise<Article[]> {
        return this.repository.findAll();
    }

    async getPublishedArticles(): Promise<Article[]> {
        return this.repository.findPublished();
    }

    async getArticleById(id: string): Promise<Article | null> {
        return this.repository.findById(id);
    }

    async getArticleBySlug(slug: string): Promise<Article | null> {
        return this.repository.findBySlug(slug);
    }

    async createArticle(data: CreateArticleDTO): Promise<Article> {
        // Generate slug if not present
        const slug = data.slug || slugify(data.title, { lower: true, strict: true });

        // Handle publishedAt
        let publishedAt = data.publishedAt;
        if (data.status === "PUBLISHED" && !publishedAt) {
            publishedAt = new Date();
        }

        return this.repository.create({ ...data, slug, publishedAt });
    }

    async updateArticle(id: string, data: UpdateArticleDTO): Promise<Article> {
        if (data.status === "PUBLISHED" && !data.publishedAt) {
            const currentArticle = await this.repository.findById(id);
            if (currentArticle?.status !== "PUBLISHED") {
                data = { ...data, publishedAt: new Date() };
            }
        }

        if (data.title && !data.slug) {
            // Option: update slug when title changes? prefer separate slug field editing or auto-update if requested.
            // For now, keep existing slug unless explicit.
        }
        return this.repository.update(id, data);
    }

    async deleteArticle(id: string): Promise<void> {
        return this.repository.delete(id);
    }
}
