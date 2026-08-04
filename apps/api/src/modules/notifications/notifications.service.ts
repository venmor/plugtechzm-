import { Injectable } from "@nestjs/common";

@Injectable()
export class NotificationsService {
  listNotificationRules() {
    return [
      { event: "low_stock", channel: "dashboard", enabled: true },
      { event: "new_order", channel: "whatsapp", enabled: true },
      { event: "layby_due", channel: "whatsapp", enabled: true },
      { event: "warranty_expiring", channel: "email", enabled: true },
    ];
  }

  previewReminder(reference: string) {
    return {
      reference,
      message: `Hello from PlugTechZM. Your layby ${reference} has an upcoming payment due. Please contact 0770848728 if you need help.`,
    };
  }
}
