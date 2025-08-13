import {Request, Response} from 'express';

import {PrismaClient} from "../generated/prisma"
import UserService from "../services/UserService";
import {CreateUserDto} from "../dtos/CreateUserDto";
import {LoginDto} from "../dtos/LoginDto";
import {CreateUserSchema} from "../schemas/CreateUserSchema";
import {LoginSchema} from "../schemas/LoginSchema";
import {z} from "zod";

const prisma = new PrismaClient();
const userService = new UserService(prisma);

class UserController {
    static async register(req: Request, res: Response): Promise<void> {
        try {
            const userDto = CreateUserSchema.parse(req.body) as CreateUserDto;
            const user = await userService.register(userDto);
            res.status(201).json({ message: 'User registered successfully', userId: user.id });
        } catch (error) {
            if (error instanceof z.ZodError) {
                res.status(400).json({ error: error.issues.map(issue => issue.message) });
            } else {
                res.status(400).json({ error: (error as Error).message });
            }
        }
    }

    static async login(req: Request, res: Response): Promise<void> {
        try {
            // Validate request body against LoginSchema
            const loginDto = LoginSchema.parse(req.body) as LoginDto;
            const { token } = await userService.login(loginDto);
            res.status(200).json({ token });
        } catch (error) {
            if (error instanceof z.ZodError) {
                res.status(400).json({ error: error.issues.map(issue => issue.message) });
            } else {
                res.status(401).json({ error: (error as Error).message });
            }
        }
    }
}


export default UserController;