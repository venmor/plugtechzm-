import { Inject, Injectable, Logger, OnModuleInit, Optional } from "@nestjs/common";
import { buildWhatsAppUrl, defaultManagementSettings, type ManagementSettings } from "@plugtechzm/shared";
import { PrismaService } from "../../prisma/prisma.service.js";
import { UpdateManagementSettingsDto } from "./dto/update-management-settings.dto.js";

type SettingsStoreClient = {
  $executeRawUnsafe: (query: string, ...values: unknown[]) => Promise<unknown>;
  $queryRawUnsafe: <T = unknown>(query: string, ...values: unknown[]) => Promise<T>;
};

const SETTINGS_KEY = "management";

@Injectable()
export class SettingsService implements OnModuleInit {
  private readonly logger = new Logger(SettingsService.name);
  private fallbackSettings: ManagementSettings = defaultManagementSettings;

  constructor(@Optional() @Inject(PrismaService) private readonly prisma?: PrismaService) {}

  async onModuleInit() {
    await this.ensureStore();
  }

  async getPublicSettings() {
    const settings = await this.getManagementSettings();
    return {
      brandName: settings.brandName,
      tagline: settings.tagline,
      domain: settings.domain,
      supportEmail: settings.supportEmail,
      customerPromise: settings.customerPromise,
      updatedAt: settings.updatedAt,
    };
  }

  async getManagementSettings(): Promise<ManagementSettings> {
    const client = this.storeClient;
    if (!client) return this.fallbackSettings;

    try {
      const rows = await client.$queryRawUnsafe<Array<{ value: ManagementSettings }>>(
        "SELECT value FROM management_settings WHERE key = $1",
        SETTINGS_KEY,
      );
      return rows[0]?.value ? this.mergeSettings(rows[0].value) : this.fallbackSettings;
    } catch (error) {
      this.logger.warn(`Using fallback management settings. ${(error as Error).message}`);
      return this.fallbackSettings;
    }
  }

  async updateManagementSettings(input: UpdateManagementSettingsDto): Promise<ManagementSettings> {
    const current = await this.getManagementSettings();
    const next = this.mergeSettings({
      ...current,
      ...this.cleanInput(input),
      updatedAt: new Date().toISOString(),
    });

    this.fallbackSettings = next;
    const client = this.storeClient;
    if (!client) return next;

    try {
      await client.$executeRawUnsafe(
        "INSERT INTO management_settings (key, value, updated_at) VALUES ($1, $2::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()",
        SETTINGS_KEY,
        JSON.stringify(next),
      );
    } catch (error) {
      this.logger.warn(`Management settings were kept in memory only. ${(error as Error).message}`);
    }

    return next;
  }

  async buildWhatsAppRedirect(message?: string): Promise<string> {
    const settings = await this.getManagementSettings();
    const safeMessage = message?.trim() || "Hello PlugTechZM, I would like help with an electronics purchase.";
    return buildWhatsAppUrl(safeMessage, settings.whatsappE164);
  }

  private async ensureStore() {
    const client = this.storeClient;
    if (!client) return;

    try {
      await client.$executeRawUnsafe(
        "CREATE TABLE IF NOT EXISTS management_settings (key TEXT PRIMARY KEY, value JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW())",
      );
      await client.$executeRawUnsafe(
        "INSERT INTO management_settings (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING",
        SETTINGS_KEY,
        JSON.stringify(defaultManagementSettings),
      );
    } catch (error) {
      this.logger.warn(`Management settings persistence is unavailable. ${(error as Error).message}`);
    }
  }

  private get storeClient() {
    return (this.prisma?.rawClient as SettingsStoreClient | null | undefined) ?? null;
  }

  private cleanInput(input: UpdateManagementSettingsDto) {
    return Object.fromEntries(
      Object.entries(input)
        .map(([key, value]) => [key, typeof value === "string" ? value.trim() : value])
        .filter(([, value]) => value !== undefined && value !== ""),
    );
  }

  private mergeSettings(settings: Partial<ManagementSettings>): ManagementSettings {
    return {
      ...defaultManagementSettings,
      ...settings,
      whatsappLocal: settings.whatsappLocal?.replaceAll(" ", "") ?? defaultManagementSettings.whatsappLocal,
      whatsappE164: settings.whatsappE164?.replace(/\D/g, "") ?? defaultManagementSettings.whatsappE164,
      updatedAt: settings.updatedAt ?? new Date().toISOString(),
    };
  }
}
