import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

@ApiTags("health")
@Controller("health")
export class HealthController {
  @Get()
  health() {
    return {
      status: "ok",
      service: "plugtechzm-api",
      version: "4.0.0",
      timestamp: new Date().toISOString(),
    };
  }
}
