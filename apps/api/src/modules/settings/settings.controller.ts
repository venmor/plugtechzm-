import { Body, Controller, Get, Inject, Put, Query, Redirect } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { SettingsService } from "./settings.service.js";
import { UpdateManagementSettingsDto } from "./dto/update-management-settings.dto.js";

@ApiTags("settings")
@Controller()
export class SettingsController {
  constructor(@Inject(SettingsService) private readonly settingsService: SettingsService) {}

  @Get("settings/public")
  publicSettings() {
    return this.settingsService.getPublicSettings();
  }

  @Get("contact/whatsapp")
  @Redirect(undefined, 302)
  async whatsappRedirect(@Query("message") message?: string) {
    return { url: await this.settingsService.buildWhatsAppRedirect(message) };
  }

  @ApiBearerAuth()
  @Get("admin/settings/management")
  managementSettings() {
    return this.settingsService.getManagementSettings();
  }

  @ApiBearerAuth()
  @Put("admin/settings/management")
  updateManagementSettings(@Body() input: UpdateManagementSettingsDto) {
    return this.settingsService.updateManagementSettings(input);
  }
}
