import { Body, Controller, Get, Inject, Param, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { IsIn, IsInt, IsString, Min } from "class-validator";
import { InventoryService } from "./inventory.service.js";

class ReserveStockDto {
  @IsString()
  branchId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsIn(["cart", "layby", "order"])
  channel!: "cart" | "layby" | "order";
}

@ApiTags("inventory")
@Controller("inventory")
export class InventoryController {
  constructor(@Inject(InventoryService) private readonly inventoryService: InventoryService) {}

  @Get("branches")
  branchSummary() {
    return { data: this.inventoryService.branchSummary() };
  }

  @Get("products/:id")
  productStock(@Param("id") id: string) {
    return this.inventoryService.productStock(id);
  }

  @ApiBearerAuth()
  @Post("products/:id/reservations")
  reserveStock(@Param("id") id: string, @Body() input: ReserveStockDto) {
    return this.inventoryService.reserveStock(id, input.branchId, input.quantity, input.channel);
  }
}
