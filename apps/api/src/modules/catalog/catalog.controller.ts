import { Body, Controller, Get, Inject, Param, Post, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { CatalogService } from "./catalog.service.js";
import { CreateProductDto } from "./dto/create-product.dto.js";

@ApiTags("catalog")
@Controller()
export class CatalogController {
  constructor(@Inject(CatalogService) private readonly catalogService: CatalogService) {}

  @Get("products")
  listProducts(@Query("q") q?: string, @Query("categoryId") categoryId?: string, @Query("conditionId") conditionId?: string) {
    return { data: this.catalogService.listProducts({ q, categoryId, conditionId }) };
  }

  @Get("products/:id")
  getProduct(@Param("id") id: string) {
    return this.catalogService.getProduct(id);
  }

  @Get("categories")
  listCategories() {
    return { data: this.catalogService.listCategories() };
  }

  @Get("conditions")
  listConditions() {
    return { data: this.catalogService.listConditions() };
  }

  @ApiBearerAuth()
  @Post("products")
  createProduct(@Body() input: CreateProductDto) {
    return this.catalogService.createProductDraft(input);
  }
}
