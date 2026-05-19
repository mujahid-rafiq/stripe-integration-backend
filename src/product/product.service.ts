import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  // ➕ Create Product
  create(data: Partial<Product>) {
    return this.productRepo.save(data);
  }

  // 📦 Get All Products
  findAll() {
    return this.productRepo.find();
  }

  // 🔍 Get Single Product
  findOne(id: number) {
    return this.productRepo.findOneBy({ id });
  }

  // ❌ Delete Product
  remove(id: number) {
    return this.productRepo.delete(id);
  }
}