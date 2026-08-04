import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuditModule } from "./modules/audit/audit.module.js";
import { AuthModule } from "./modules/auth/auth.module.js";
import { CatalogModule } from "./modules/catalog/catalog.module.js";
import { HealthModule } from "./modules/health/health.module.js";
import { InventoryModule } from "./modules/inventory/inventory.module.js";
import { LaybyModule } from "./modules/layby/layby.module.js";
import { NotificationsModule } from "./modules/notifications/notifications.module.js";
import { OrdersModule } from "./modules/orders/orders.module.js";
import { ReviewsModule } from "./modules/reviews/reviews.module.js";
import { SettingsModule } from "./modules/settings/settings.module.js";
import { PrismaModule } from "./prisma/prisma.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    HealthModule,
    AuthModule,
    CatalogModule,
    InventoryModule,
    OrdersModule,
    LaybyModule,
    NotificationsModule,
    AuditModule,
    SettingsModule,
    ReviewsModule,
  ],
})
export class AppModule {}
