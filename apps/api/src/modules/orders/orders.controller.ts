import { Body, Controller, Get, Inject, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";
import { OrdersService } from "./orders.service.js";

class CreateWhatsAppOrderDto {
  @IsString()
  productId!: string;

  @IsOptional()
  @IsString()
  customerName?: string;

  @IsOptional()
  @IsString()
  preferredDelivery?: string;
}

@ApiTags("orders")
@Controller("orders")
export class OrdersController {
  constructor(@Inject(OrdersService) private readonly ordersService: OrdersService) {}

  @ApiBearerAuth()
  @Get()
  listOrders() {
    return { data: this.ordersService.listOrders() };
  }

  @Post("whatsapp")
  createWhatsAppOrder(@Body() input: CreateWhatsAppOrderDto) {
    return this.ordersService.createWhatsAppOrder(input);
  }
}
