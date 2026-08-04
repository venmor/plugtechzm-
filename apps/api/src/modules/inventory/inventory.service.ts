import { Injectable, NotFoundException } from "@nestjs/common";
import { branches, getProductById, products } from "@plugtechzm/shared";

@Injectable()
export class InventoryService {
  branchSummary() {
    return branches.map((branch) => {
      const units = products.reduce((sum, product) => sum + Number(product.stock[branch.id] ?? 0), 0);
      return {
        branch,
        units,
        state: units < 4 ? "reorder_watch" : "healthy",
      };
    });
  }

  productStock(productId: string) {
    const product = getProductById(productId);
    if (!product) throw new NotFoundException(`Product ${productId} was not found`);
    return {
      productId,
      sku: product.sku,
      stock: branches.map((branch) => ({
        branchId: branch.id,
        branchName: branch.name,
        quantity: product.stock[branch.id] ?? 0,
      })),
    };
  }

  reserveStock(productId: string, branchId: string, quantity: number, channel: "cart" | "layby" | "order") {
    const product = getProductById(productId);
    if (!product) throw new NotFoundException(`Product ${productId} was not found`);
    return {
      reservationId: `rsrv_${Date.now()}`,
      productId,
      branchId,
      quantity,
      channel,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    };
  }
}
