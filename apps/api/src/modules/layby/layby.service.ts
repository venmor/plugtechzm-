import { Injectable, NotFoundException } from "@nestjs/common";
import { getProductById } from "@plugtechzm/shared";

@Injectable()
export class LaybyService {
  estimate(productId: string, depositPercent: number, months: number) {
    const product = getProductById(productId);
    if (!product) throw new NotFoundException(`Product ${productId} was not found`);

    const deposit = Math.round(product.price * (depositPercent / 100));
    const balance = product.price - deposit;
    const monthly = Math.ceil(balance / months);

    return {
      productId,
      price: product.price,
      depositPercent,
      months,
      deposit,
      balance,
      monthly,
      available: product.layby.available,
    };
  }

  createSchedule(productId: string, depositPercent: number, months: number) {
    const estimate = this.estimate(productId, depositPercent, months);
    return {
      laybyId: `lby_${Date.now()}`,
      status: "Reserved",
      completionPercentage: depositPercent,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      ...estimate,
    };
  }
}
