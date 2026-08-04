import type { Category, Product } from "@plugtechzm/shared";
import { totalStock } from "@plugtechzm/shared";

export type CategoryShortcut = {
  id: string;
  label: string;
  href: string;
  image: string;
  count: number;
  tone: string;
};

const shortcutOrder = ["phones", "laptops", "gaming", "audio", "smart-watches", "cameras", "accessories"];

const shortcutTones: Record<string, string> = {
  phones: "#dffad2",
  laptops: "#dcecff",
  gaming: "#ffe2c4",
  audio: "#e7defd",
  "smart-watches": "#dbf7ef",
  cameras: "#ffe1e8",
  accessories: "#f4e8c8",
};

export function formatZmw(amount: number) {
  return `ZMW ${amount.toLocaleString("en-ZM")}`;
}

export function getCategoryShortcuts(categories: Category[], products: Product[]): CategoryShortcut[] {
  const fallbackImage = "/plugtech2nd.png";

  return shortcutOrder
    .map((categoryId) => categories.find((category) => category.id === categoryId))
    .filter((category): category is Category => Boolean(category))
    .map((category) => {
      const categoryProducts = products.filter((product) => product.categoryId === category.id);
      const firstProduct = categoryProducts[0];

      return {
        id: category.id,
        label: category.label.replace(" PCs", ""),
        href: `/?category=${category.id}#catalog`,
        image: firstProduct?.image ?? fallbackImage,
        count: categoryProducts.length,
        tone: shortcutTones[category.id] ?? "#edf4ef",
      };
    });
}

export function getHeroProducts(products: Product[]) {
  return products
    .filter((product) => product.featured && product.oldPrice)
    .toSorted((a, b) => a.dealRank - b.dealRank || a.arrivalRank - b.arrivalRank)
    .slice(0, 3);
}

export function getNewArrivalProducts(products: Product[], limit = 6) {
  return products.toSorted((a, b) => a.arrivalRank - b.arrivalRank).slice(0, limit);
}

export function getDealProducts(products: Product[], limit = 4) {
  return products
    .filter((product) => product.oldPrice && product.oldPrice > product.price)
    .toSorted((a, b) => a.dealRank - b.dealRank)
    .slice(0, limit);
}

export function getPopularProducts(products: Product[], limit = 4) {
  return products
    .filter((product) => product.reviews > 0)
    .toSorted((a, b) => b.reviews - a.reviews || b.rating - a.rating)
    .slice(0, limit);
}

export function getAvailabilityMessage(product: Product) {
  const stock = totalStock(product);

  if (product.availability === "Built to order") {
    return "Built to order; ask for the build timeline.";
  }

  if (product.availability === "Reserved") {
    return "Reserved; ask about the next matching unit.";
  }

  if (product.availability === "Partially Paid") {
    return "Partially paid; ask before making plans.";
  }

  if (stock === 0) {
    return "Ask PlugTechZM to confirm incoming stock.";
  }

  if (stock === 1) {
    return "1 unit recorded in branch stock.";
  }

  return `${stock} units recorded across PlugTechZM stock.`;
}

export function isNewArrival(product: Product) {
  return product.arrivalRank <= 3;
}
