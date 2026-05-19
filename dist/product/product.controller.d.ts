import { ProductService } from './product.service';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    create(body: {
        name: string;
        description: string;
        price: number;
        image?: string;
    }): Promise<Partial<import("./product.entity").Product> & import("./product.entity").Product>;
    findAll(): Promise<import("./product.entity").Product[]>;
    findOne(id: number): Promise<import("./product.entity").Product>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
