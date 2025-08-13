import {categories, PrismaClient} from "../generated/prisma"

import {ICategoryService} from "../interfaces/ICategoryService";
import {CreateCategoryDto} from "../dtos/CreateCategoryDto";
import {UpdateCategoryDto} from "../dtos/UpdateCategoryDto";

class CategoryService implements ICategoryService {

    constructor(private prisma: PrismaClient) {}

    async create(categoryDto: CreateCategoryDto): Promise<categories> {
        return this.prisma.categories.create({
            data: {
                name: categoryDto.name,
                description: categoryDto.description,
            }
        })
    }

    async findAll(): Promise<categories[]> {
        return this.prisma.categories.findMany({
            where: { status: 1 }, // Only active
        });
    }

    async findOne(id: number): Promise<categories | null> {
        return this.prisma.categories.findUnique({
            where: { id },
        });
    }

    async update(id: number, updateDto: UpdateCategoryDto): Promise<categories> {
        return this.prisma.categories.update({
            where: { id },
            data: updateDto,
        });
    }

    async remove(id: number): Promise<categories> {
        return this.prisma.categories.update({
            where: { id },
            data: { status: 0 },
        });
    }
}


export default CategoryService;