import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";

type RuntimePrismaClient = {
  $connect: () => Promise<void>;
  $disconnect: () => Promise<void>;
};

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  private client: RuntimePrismaClient | null = null;

  async onModuleInit() {
    if (!process.env.DATABASE_URL) {
      this.logger.warn("DATABASE_URL is not configured; Prisma is running in seed-data fallback mode.");
      return;
    }

    try {
      const prismaModule = (await import("@prisma/client")) as {
        PrismaClient?: new () => RuntimePrismaClient;
      };
      if (!prismaModule.PrismaClient) {
        this.logger.warn("Prisma client is not generated; run `npm run prisma:generate` when engine downloads are available.");
        return;
      }
      this.client = new prismaModule.PrismaClient();
      await this.client.$connect();
    } catch (error) {
      this.logger.warn(`Prisma client unavailable; API will use in-memory seed data. ${(error as Error).message}`);
    }
  }

  async onModuleDestroy() {
    await this.client?.$disconnect();
  }

  get rawClient() {
    return this.client;
  }
}
