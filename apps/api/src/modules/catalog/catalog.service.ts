import { Injectable, NotFoundException } from "@nestjs/common";
import { categories, conditions, getProductById, products, type Product } from "@plugtechzm/shared";

@Injectable()
export class CatalogService {
  listProducts(filters?: { q?: string; categoryId?: string; conditionId?: string }): Product[] {
    const query = filters?.q?.trim().toLowerCase();
    return products.filter((product) => {
      const searchable = [product.name, product.brand, product.model, product.subcategory, ...product.tags, ...Object.values(product.specs)]
        .join(" ")
        .toLowerCase();
      return (
        (!query || searchable.includes(query)) &&
        (!filters?.categoryId || product.categoryId === filters.categoryId) &&
        (!filters?.conditionId || product.conditionId === filters.conditionId)
      );
    });
  }

  getProduct(productId: string): Product {
    const product = getProductById(productId);
    if (!product) {
      throw new NotFoundException(`Product ${productId} was not found`);
    }
    return product;
  }

  listCategories() {
    return categories;
  }

  listConditions() {
    return conditions;
  }

  createProductDraft(input: {
    name: string;
    brand: string;
    model: string;
    categoryId: string;
    conditionId: string;
    sku: string;
    price: number;
    costPrice: number;
    specs?: Record<string, string>;
    laybyAvailable?: boolean;
  }) {
    return {
      id: input.sku.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      ...input,
      status: "draft",
      createdAt: new Date().toISOString(),
    };
  }
}
