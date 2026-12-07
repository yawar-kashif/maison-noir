import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    password: z.string().min(10).max(128)
  }),
  params: z.object({}),
  query: z.object({})
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email(),
    password: z.string().min(1).max(128)
  }),
  params: z.object({}),
  query: z.object({})
});

export const productSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(180),
    slug: z.string().trim().min(2).max(200).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: z.string().max(10000).optional().nullable(),
    price: z.coerce.number().positive(),
    compareAtPrice: z.coerce.number().positive().optional().nullable(),
    categoryId: z.string().uuid().optional().nullable(),
    images: z.array(z.string().url()).default([]),
    stock: z.coerce.number().int().min(0).default(0),
    isFeatured: z.boolean().default(false),
    isActive: z.boolean().default(true)
  }),
  params: z.object({}),
  query: z.object({})
});

export const categorySchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: z.string().max(1000).optional().nullable(),
    imageUrl: z.string().url().optional().nullable()
  }),
  params: z.object({}),
  query: z.object({})
});
