import { z } from "zod";
import { AD_CATEGORIES } from "../types/ad";


export const adInputSchema = z.object({
  
  title: z
    .string("Title is required.")
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(100, "Title can have at most 100 characters."),
  description: z
    .string("Description is required.")
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(2000, "Description can have at most 2000 characters."),
  area: z
    .string("Area is required.")
    .trim()
    .min(2, "Area must be at least 2 characters.")
    .max(60, "Area can have at most 60 characters."),
  
  category: z.enum(AD_CATEGORIES, "Choose a category from the list."),
});

export type AdInput = z.infer<typeof adInputSchema>;


export const adIdSchema = z.string().regex(/^[1-9]\d{0,17}$/);