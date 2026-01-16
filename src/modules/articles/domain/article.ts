import { z } from "zod";

// Domain Entity Definitions
export enum ArticleStatus {
    DRAFT = "DRAFT",
    PUBLISHED = "PUBLISHED",
}

export const ArticleSchema = z.object({
    id: z.string().uuid(),
    title: z.string().min(1, "Title is required"),
    slug: z.string().min(1, "Slug is required"),
    content: z.string(),
    excerpt: z.string().nullable(),
    status: z.nativeEnum(ArticleStatus),
    publishedAt: z.date().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export type Article = z.infer<typeof ArticleSchema>;

export const CreateArticleSchema = ArticleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    status: true,
    publishedAt: true,
    slug: true,
}).extend({
    status: z.nativeEnum(ArticleStatus).optional(),
    slug: z.string().optional().or(z.literal("")),
    publishedAt: z.date().nullable().optional(),
});

export type CreateArticleDTO = z.infer<typeof CreateArticleSchema>;

export const UpdateArticleSchema = CreateArticleSchema.partial();
export type UpdateArticleDTO = z.infer<typeof UpdateArticleSchema>;
