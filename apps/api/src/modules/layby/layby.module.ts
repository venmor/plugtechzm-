import { Module } from "@nestjs/common";
import { LaybyController } from "./layby.controller.js";
import { LaybyService } from "./layby.service.js";

@Module({
  controllers: [LaybyController],
  providers: [LaybyService],
})
export class LaybyModule {}
