import "reflect-metadata";
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const allowedOrigins = process.env.CORS_ORIGIN?.split(",").map((origin) => origin.trim()).filter(Boolean) ?? [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
  ];

  app.setGlobalPrefix("api/v1");
  app.enableCors({
    origin(origin: string | undefined, callback: (error: Error | null, allow?: boolean) => void) {
      callback(null, isAllowedOrigin(origin, allowedOrigins));
    },
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidUnknownValues: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle("PlugTechZM API")
    .setDescription("Versioned API for catalog, inventory, orders, layby, notifications, audit logs, and admin operations.")
    .setVersion("4.0.0")
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
}

void bootstrap();

function isAllowedOrigin(origin: string | undefined, allowedOrigins: string[]) {
  if (!origin) return true;

  return allowedOrigins.some((allowedOrigin) => {
    if (allowedOrigin === "*" || allowedOrigin === origin) return true;
    if (!allowedOrigin.includes("*")) return false;

    const [protocol, hostnamePattern] = allowedOrigin.split("://");
    const [originProtocol, originHostname] = origin.split("://");
    if (!protocol || !hostnamePattern || protocol !== originProtocol) return false;

    const suffix = hostnamePattern.replace(/^\*\./, ".");
    return hostnamePattern.startsWith("*.") && originHostname.endsWith(suffix);
  });
}
