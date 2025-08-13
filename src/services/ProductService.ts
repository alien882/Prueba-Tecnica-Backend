import {PrismaClient, products} from "../generated/prisma"

import {IProductService} from "../interfaces/IProductService";
import {CreateProductDto} from "../dtos/CreateProductDto";
import {UpdateProductDto} from "../dtos/UpdateProductDto";

class ProductService implements IProductService {

    constructor(private prisma: PrismaClient) {}

    async create(productDto: CreateProductDto): Promise<products> {
        return this.prisma.products.create({
            data: {
                name: productDto.name,
                description: productDto.description,
                price: productDto.price,
                stock: productDto.stock,
                category_id: productDto.categoryId,
            },
        });
    }

    async findAll(): Promise<products[]> {
        return this.prisma.products.findMany({
            where: { status: 1 },
            include: { categories: true }, // Include relation
        });
    }

    async findOne(id: number): Promise<products | null> {
        return this.prisma.products.findUnique({
            where: { id },
            include: { categories: true },
        });
    }

    async update(id: number, updateDto: UpdateProductDto): Promise<products> {
        return this.prisma.products.update({
            where: { id },
            data: updateDto,
        });
    }

    async remove(id: number): Promise<products> {
        return this.prisma.products.update({
            where: { id },
            data: { status: 0 },
        });
    }
}


export default ProductService;