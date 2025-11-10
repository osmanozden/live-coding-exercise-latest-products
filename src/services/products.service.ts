import { Product } from "../interfaces/product";
import { ProductsRepository } from "../repositories/products.repository";

export class ProductsService {
  private productsRepository: ProductsRepository;

  constructor() {
    this.productsRepository = new ProductsRepository();
  }

  getProductById(id: string): Product | undefined {
    return this.productsRepository.getById(id);
  }

  getProducts(): Product[] {
    return this.productsRepository.getProductsLatestVersions();
  }

  getProductsLatestVersions(): Product[] {
    return this.productsRepository.getProductsLatestVersions();
  }

  getProductLatestVersionByProductName(name: string): Product[] {
    return this.productsRepository.getProductLatestVersionByProductName(name);
  }
}