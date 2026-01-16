import { Article, CreateArticleDTO, UpdateArticleDTO } from "../domain/article";

export interface IArticleRepository {
    findAll(): Promise<Article[]>;
    findById(id: string): Promise<Article | null>;
    findBySlug(slug: string): Promise<Article | null>;
    create(data: CreateArticleDTO): Promise<Article>;
    update(id: string, data: UpdateArticleDTO): Promise<Article>;
    delete(id: string): Promise<void>;
    findPublished(): Promise<Article[]>;
}
