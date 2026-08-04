import { Controller, Get, Inject } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { ReviewsService } from "./reviews.service.js";

@ApiTags("reviews")
@Controller("reviews")
export class ReviewsController {
  constructor(@Inject(ReviewsService) private readonly reviewsService: ReviewsService) {}

  @Get("public")
  listPublicReviews() {
    return { data: this.reviewsService.listPublicReviews() };
  }
}
