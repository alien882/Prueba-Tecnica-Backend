import {products} from "../generated/prisma"

import {CreateProductDto} from "../dtos/CreateProductDto";
import {UpdateProductDto} from "../dtos/UpdateProductDto";

export interface IProductService {
    create(productDto: CreateProductDto): Promise<products>;
    findAll(): Promise<products[]>;
    findOne(id: number): Promise<products | null>;
    update(id: number, updateDto: UpdateProductDto): Promise<products>;
    remove(id: number): Promise<products>; // Soft delete
}