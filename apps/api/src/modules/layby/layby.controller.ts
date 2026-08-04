import { Body, Controller, Get, Inject, Param, Post, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { IsInt, IsString, Max, Min } from "class-validator";
import { LaybyService } from "./layby.service.js";

class CreateLaybyDto {
  @IsString()
  productId!: string;

  @IsInt()
  @Min(20)
  @Max(70)
  depositPercent!: number;

  @IsInt()
  @Min(2)
  @Max(4)
  months!: number;
}

@ApiTags("layby")
@Controller("layby")
export class LaybyController {
  constructor(@Inject(LaybyService) private readonly laybyService: LaybyService) {}

  @Get("estimate/:productId")
  estimate(@Param("productId") productId: string, @Query("depositPercent") depositPercent = "35", @Query("months") months = "3") {
    return this.laybyService.estimate(productId, Number(depositPercent), Number(months));
  }

  @ApiBearerAuth()
  @Post()
  createSchedule(@Body() input: CreateLaybyDto) {
    return this.laybyService.createSchedule(input.productId, input.depositPercent, input.months);
  }
}
