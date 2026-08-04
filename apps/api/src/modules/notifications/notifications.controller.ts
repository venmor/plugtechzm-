import { Controller, Get, Inject, Param } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { NotificationsService } from "./notifications.service.js";

@ApiTags("notifications")
@ApiBearerAuth()
@Controller("notifications")
export class NotificationsController {
  constructor(@Inject(NotificationsService) private readonly notificationsService: NotificationsService) {}

  @Get("rules")
  rules() {
    return { data: this.notificationsService.listNotificationRules() };
  }

  @Get("layby/:reference/preview")
  previewLaybyReminder(@Param("reference") reference: string) {
    return this.notificationsService.previewReminder(reference);
  }
}
