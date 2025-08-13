import {categories} from "../generated/prisma";

import {CreateCategoryDto} from "../dtos/CreateCategoryDto";
import {UpdateCategoryDto} from "../dtos/UpdateCategoryDto";

export interface ICategoryService {
    create(categoryDto: CreateCategoryDto): Promise<categories>;
    findAll(): Promise<categories[]>;
    findOne(id: number): Promise<categories | null>;
    update(id: number, updateDto: UpdateCategoryDto): Promise<categories>;
    remove(id: number): Promise<categories>; // Soft delete by setting status=0
}