import {z} from "zod";

export const UpdateCategorySchema = z.object({
    name: z.string().min(1).max(50).optional(),
    description: z.string().optional(),
    status: z.number().int().min(0).max(1).optional(),
});