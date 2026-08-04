import { Injectable } from "@nestjs/common";
import { buildWhatsAppUrl, sampleOrderQueue } from "@plugtechzm/shared";

@Injectable()
export class OrdersService {
  listOrders() {
    return sampleOrderQueue;
  }

  createWhatsAppOrder(input: { productId: string; customerName?: string; preferredDelivery?: string }) {
    const reference = `PTZM-WA-${Math.floor(10000 + Math.random() * 89999)}`;
    return {
      reference,
      channel: "WhatsApp",
      status: "WhatsApp Inquiry",
      productId: input.productId,
      customerName: input.customerName ?? "WhatsApp customer",
      preferredDelivery: input.preferredDelivery ?? "Confirm on WhatsApp",
      whatsappUrl: buildWhatsAppUrl(`Hello PlugTechZM, order reference ${reference}. I want to confirm product ${input.productId}.`),
      createdAt: new Date().toISOString(),
    };
  }
}
