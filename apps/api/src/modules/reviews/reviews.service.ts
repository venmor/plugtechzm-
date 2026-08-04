import { Injectable } from "@nestjs/common";
import { getCustomerReviews } from "@plugtechzm/shared";

@Injectable()
export class ReviewsService {
  listPublicReviews() {
    return getCustomerReviews();
  }
}
