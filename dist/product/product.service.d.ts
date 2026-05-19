import { Repository } from 'typeorm';
import { Product } from './product.entity';
export declare class ProductService {
    private productRepo;
    constructor(productRepo: Repository<Product>);
    create(data: Partial<Product>): Promise<Partial<Product> & Product>;
    findAll(): Promise<Product[]>;
    findOne(id: number): Promise<Product>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
