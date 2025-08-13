export interface CreateProductDto {
    name: string;
    description: string | null;
    price: number;
    stock: number;
    categoryId: number | null;
}