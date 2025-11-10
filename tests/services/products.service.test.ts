import { expect, it, describe, beforeEach, jest } from "@jest/globals";
import { Product } from "../../src/interfaces/product";
import { ProductsRepository } from "../../src/repositories/products.repository";
import { ProductsService } from "../../src/services/products.service";

jest.mock("../../src/repositories/products.repository");

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Product 1",
    modelId: "",
    colorName: "",
    internalInfo: "",
  },
  {
    id: "2",
    name: "Product 2",
    modelId: "",
    colorName: "",
    internalInfo: "",
  },
];

describe("ProductsService", () => {
  let service: ProductsService;
  let repoMock: ProductsRepository;

  beforeEach(() => {
    repoMock = {
      getAll: jest.fn().mockReturnValue(mockProducts),
      getById: jest.fn((id: string) => mockProducts.find((p) => p.id === id)),
    } as unknown as ProductsRepository;
    service = new ProductsService();
    // @ts-ignore
    service.productsRepository = repoMock;
  });

  it("getProducts should return all products", () => {
    const products = service.getProducts();
    expect(products).toEqual(mockProducts);
    expect(repoMock.getAll).toHaveBeenCalled();
  });

  it("getProductById should return the correct product for a valid id", () => {
    const product = service.getProductById("1");
    expect(product).toEqual(mockProducts[0]);
    expect(repoMock.getById).toHaveBeenCalledWith("1");
  });

  it("getProductById should return undefined for an invalid id", () => {
    const product = service.getProductById("999");
    expect(product).toBeUndefined();
    expect(repoMock.getById).toHaveBeenCalledWith("999");
  });
});
