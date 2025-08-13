import {Request, Response} from "express"

import {PrismaClient} from "../generated/prisma"
import {z} from "zod";

import ProductService from "../services/ProductService";
import {CreateProductSchema} from "../schemas/CreateProductSchema";
import {CreateProductDto} from "../dtos/CreateProductDto";
import {UpdateProductSchema} from "../schemas/UpdateProductSchema";
import {UpdateProductDto} from "../dtos/UpdateProductDto";

const prisma = new PrismaClient();
const productService = new ProductService(prisma);

class ProductController {
    static async create(req: Request, res: Response): Promise<void> {
        try {
            const productDto = CreateProductSchema.parse(req.body) as CreateProductDto;
            const product = await productService.create(productDto);
            res.status(201).json(product);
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
            const products = await productService.findAll();
            res.status(200).json(products);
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

            const product = await productService.findOne(id);
            if (!product || product.status !== 1) {
                res.status(404).json({ error: 'Product not found or inactive' });
            } else {
                res.status(200).json(product);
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

            const product = await productService.findOne(id);
            if (!product || product.status !== 1) {
                res.status(404).json({ error: 'Product not found or inactive' });
                return;
            }
            const updateDto = UpdateProductSchema.parse(req.body) as UpdateProductDto;
            const updatedProduct = await productService.update(id, updateDto);
            res.status(200).json(updatedProduct);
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

            const product = await productService.findOne(id);
            if (!product || product.status !== 1) {
                res.status(404).json({ error: 'Product not found or inactive' });
                return;
            }
            const deletedProduct = await productService.remove(id);
            res.status(200).json({ message: 'Product soft deleted', product: deletedProduct });
        } catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }
}


export default ProductController;