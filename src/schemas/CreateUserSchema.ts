import {z} from "zod";

export const CreateUserSchema = z.object({
    username: z.string().min(1, 'Username is required').max(50, 'Username must be 50 characters or less'),
    password: z.string().min(1, 'Password is required'),
    email: z.string().min(1, 'Email is required'),
    role: z.string().optional().default('user'),
});