import { Injectable } from "@nestjs/common";
import { sampleAuditEvents } from "@plugtechzm/shared";

@Injectable()
export class AuditService {
  listEvents() {
    return sampleAuditEvents;
  }

  recordEvent(input: { actor: string; action: string; entity: string }) {
    return {
      id: `aud_${Date.now()}`,
      ...input,
      createdAt: new Date().toISOString(),
    };
  }
}
