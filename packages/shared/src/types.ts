export type CurrencyCode = "ZMW";

export type Category = {
  id: string;
  label: string;
  parentId: string | null;
};

export type ProductCondition = {
  id: string;
  label: string;
  color: string;
  warranty: string;
  qualityScore: number;
  returnPolicy: string;
  inspectionNotes: string;
  customerMessage: string;
};

export type Branch = {
  id: string;
  name: string;
  city: string;
  coverage: string;
  hours: string;
};

export type LaybyTerms = {
  available: boolean;
  depositRate: number;
  months: number;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  model: string;
  categoryId: string;
  subcategory: string;
  conditionId: string;
  price: number;
  oldPrice?: number;
  costPrice: number;
  rating: number;
  reviews: number;
  releaseYear: number;
  sku: string;
  barcode: string;
  supplier: string;
  availability: "Available" | "Reserved" | "Built to order" | "Partially Paid";
  image: string;
  tags: string[];
  featured: boolean;
  arrivalRank: number;
  dealRank: number;
  warranty: string;
  stock: Record<string, number>;
  specs: Record<string, string>;
  features: string[];
  included: string[];
  layby: LaybyTerms;
};

export type PermissionCode =
  | "manage_settings"
  | "manage_roles"
  | "view_audit_logs"
  | "override_inventory"
  | "publish_cms"
  | "manage_orders"
  | "transfer_stock"
  | "view_reports"
  | "approve_layby"
  | "manage_products"
  | "adjust_stock"
  | "receive_supplier_delivery"
  | "track_serials"
  | "create_order"
  | "reserve_layby"
  | "message_customer"
  | "export_csv";

export type RoleDefinition = {
  role: string;
  permissions: PermissionCode[];
};

export type DashboardMetric = {
  label: string;
  value: string;
  trend: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Testimonial = {
  name: string;
  city: string;
  quote: string;
  rating: number;
};

export type ReviewSource = "seed-demo" | "customer-submitted" | "imported";

export type CustomerReview = {
  id: string;
  displayName: string;
  city: string;
  productId: string;
  rating: number;
  quote: string;
  reviewedAt: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
  source: ReviewSource;
};

export type CustomerReviewWithProduct = CustomerReview & {
  productName: string;
  productImage: string;
  productCategoryId: string;
};
