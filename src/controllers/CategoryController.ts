import {Request, Response} from "express"

import {PrismaClient} from "../generated/prisma"
import {z} from "zod";

import CategoryService from "../services/CategoryService";
import {CreateCategorySchema} from "../schemas/CreateCategorySchema";
import {CreateCategoryDto} from "../dtos/CreateCategoryDto";
import {UpdateCategoryDto} from "../dtos/UpdateCategoryDto";
import {UpdateCategorySchema} from "../schemas/UpdateCategorySchema";


const prisma = new PrismaClient();
const categoryService = new CategoryService(prisma);

class CategoryController {
    static async create(req: Request, res: Response): Promise<void> {
        try {
            const categoryDto = CreateCategorySchema.parse(req.body) as CreateCategoryDto;
            const category = await categoryService.create(categoryDto);
            res.status(201).json(category);
        } catch (error) {
            if (error instanceof z.ZodError) {
                res.status(400).json({ error: error.issues.map(issue => issue.message) });
            } else {
                res.status(400).json({ error: (error as Error).message });
            }
        }
    }

    static async findAll(req: Request, res: Response): Promise<void> {
        try {
            const categories = await categoryService.findAll();
            res.status(200).json(categories);
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }

    static async findOne(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id!);

            if (isNaN(id)) {
                res.status(400).json({ error: "id is not a number" });
                return;
            }

            const category = await categoryService.findOne(id);
            if (!category || category.status !== 1) {
                res.status(404).json({ error: 'Category not found or inactive' });
            } else {
                res.status(200).json(category);
            }
        } catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }

    static async update(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id!);

            if (isNaN(id)) {
                res.status(400).json({ error: "id is not a number" });
                return;
            }

            const category = await categoryService.findOne(id);
            if (!category || category.status !== 1) {
                res.status(404).json({ error: 'Category not found or inactive' });
                return;
            }

            const updateDto = UpdateCategorySchema.parse(req.body) as UpdateCategoryDto;
            const updatedCategory = await categoryService.update(id, updateDto);
            res.status(200).json(updatedCategory);
        } catch (error) {
            if (error instanceof z.ZodError) {
                res.status(400).json({ error: error.issues.map(issue => issue.message) });
            } else {
                res.status(400).json({ error: (error as Error).message });
            }
        }
    }

    static async remove(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id!);

            if (isNaN(id)) {
                res.status(400).json({ error: "id is not a number" });
                return;
            }

            const category = await categoryService.findOne(id);
            if (!category || category.status !== 1) {
                res.status(404).json({ error: 'Category not found or inactive' });
                return;
            }
            const deletedCategory = await categoryService.remove(id);
            res.status(200).json({ message: 'Category soft deleted', category: deletedCategory });
        } catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }
}


export default CategoryController;