import { Product } from '../interfaces/product';
import { products } from '../collections/products.collection';
import { productModels } from '../collections/products-model.collection';

export class ProductsRepository {

  getAll(): Product[] {
    return products;
  }

  getById(id: string): Product | undefined {
    return products.find(product => product.id === id);
  }

  getProductsLatestVersions(): Product[] {
    const modelsMap = new Map(productModels.map(model => [model.id, model]));
    const maxAvailableVersions = new Map<string, number>();

    products.forEach(product => {
      const model = modelsMap.get(product.modelId);
      if (model) {
        const currentMax = maxAvailableVersions.get(model.name) || 0;
        if (model.version > currentMax) {
          maxAvailableVersions.set(model.name, model.version);
        }
      }
    });

    return products.filter(product => {
      const model = modelsMap.get(product.modelId);
      return model && model.version === maxAvailableVersions.get(model.name);
    });
  }

  getProductLatestVersionByProductName(name: string): Product[] {
     return this.getProductsLatestVersions().filter(product => product.name === name);
  }
}