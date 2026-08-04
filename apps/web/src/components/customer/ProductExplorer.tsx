"use client";

import { useEffect, useMemo, useState } from "react";
import type { Category, Product, ProductCondition } from "@plugtechzm/shared";
import { getCondition, totalStock } from "@plugtechzm/shared";
import { ProductCard } from "./ProductCard";
import { formatZmw } from "./storefrontData";
import { saveStorefrontPreferences } from "./storefrontStorage";
import styles from "./ProductExplorer.module.css";

type CatalogTab = "all" | "featured" | "new" | "deals" | "top-rated";

type ProductExplorerProps = {
  products: Product[];
  categories: Category[];
  conditions: ProductCondition[];
  initialQuery?: string;
  initialCategoryId?: string;
  initialTab?: CatalogTab;
  initialLaybyOnly?: boolean;
};

const tabLabels: Array<{ id: CatalogTab; label: string }> = [
  { id: "all", label: "All products" },
  { id: "featured", label: "Featured" },
  { id: "new", label: "New arrivals" },
  { id: "deals", label: "Deals" },
  { id: "top-rated", label: "Top rated" },
];

export function ProductExplorer({
  products,
  categories,
  conditions,
  initialQuery = "",
  initialCategoryId = "all",
  initialTab = "featured",
  initialLaybyOnly = false,
}: ProductExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [conditionId, setConditionId] = useState("all");
  const [laybyOnly, setLaybyOnly] = useState(initialLaybyOnly);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [tab, setTab] = useState<CatalogTab>(initialTab);
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    setQuery(initialQuery);
    setCategoryId(initialCategoryId);
    setLaybyOnly(initialLaybyOnly);
    setTab(initialTab);
  }, [initialCategoryId, initialLaybyOnly, initialQuery, initialTab]);

  useEffect(() => {
    saveStorefrontPreferences({
      query,
      categoryId,
      conditionId,
      laybyOnly,
      inStockOnly,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    });
  }, [categoryId, conditionId, inStockOnly, laybyOnly, maxPrice, query]);

  useEffect(() => {
    setVisibleCount(6);
  }, [categoryId, conditionId, inStockOnly, laybyOnly, maxPrice, query, sort, tab]);

  const filteredProducts = useMemo(() => {
    const numericMaxPrice = maxPrice ? Number(maxPrice) : undefined;

    return products
      .filter((product) => {
        const searchable = [
          product.name,
          product.brand,
          product.model,
          product.subcategory,
          getCondition(product.conditionId).label,
          ...product.tags,
          ...Object.values(product.specs),
        ]
          .join(" ")
          .toLowerCase();
        const matchesTab =
          tab === "all"
            ? true
            : tab === "featured"
            ? product.featured
            : tab === "new"
              ? product.arrivalRank <= 6
              : tab === "deals"
                ? Boolean(product.oldPrice && product.oldPrice > product.price)
                : product.reviews > 0;

        return (
          (query.trim() === "" || searchable.includes(query.toLowerCase())) &&
          (categoryId === "all" || product.categoryId === categoryId) &&
          (conditionId === "all" || product.conditionId === conditionId) &&
          (!laybyOnly || product.layby.available) &&
          (!inStockOnly || totalStock(product) > 0) &&
          (!numericMaxPrice || product.price <= numericMaxPrice) &&
          matchesTab
        );
      })
      .toSorted((a, b) => {
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        if (sort === "newest") return b.releaseYear - a.releaseYear || a.arrivalRank - b.arrivalRank;
        if (sort === "rating") return b.rating - a.rating;
        if (tab === "new") return a.arrivalRank - b.arrivalRank;
        if (tab === "deals") return a.dealRank - b.dealRank;
        if (tab === "top-rated") return b.rating - a.rating || b.reviews - a.reviews;
        return Number(b.featured) - Number(a.featured) || a.dealRank - b.dealRank;
      });
  }, [categoryId, conditionId, inStockOnly, laybyOnly, maxPrice, products, query, sort, tab]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const comparedProducts = compareIds.map((id) => products.find((product) => product.id === id)).filter(Boolean) as Product[];

  function toggleCompare(productId: string) {
    setCompareIds((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId);
      return [productId, ...current].slice(0, 4);
    });
  }

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery);
    if (nextQuery.trim()) setTab("all");
  }

  function updateCategory(nextCategoryId: string) {
    setCategoryId(nextCategoryId);
    if (nextCategoryId !== "all") setTab("all");
  }

  function resetFilters() {
    setQuery("");
    setCategoryId("all");
    setConditionId("all");
    setLaybyOnly(false);
    setInStockOnly(false);
    setMaxPrice("");
    setSort("featured");
    setTab("featured");
  }

  return (
    <section className={styles.wrapper} id="catalog" aria-labelledby="catalog-title">
      <div className={styles.catalog}>
        <div className={styles.heading}>
          <div>
            <p>Shop catalogue</p>
            <h2 id="catalog-title">Find the right electronics</h2>
          </div>
          <span>{filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found</span>
        </div>

        <div className={styles.searchPanel}>
          <label htmlFor="catalog-search">Search products</label>
          <input id="catalog-search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="iPhone, 16GB RAM, Wi-Fi 6..." type="search" />
          <button type="button" onClick={resetFilters}>Reset</button>
        </div>

        <div className={styles.tabs} role="list" aria-label="Product views">
          {tabLabels.map((item) => (
            <button aria-pressed={tab === item.id} key={item.id} onClick={() => setTab(item.id)} type="button">
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.categoryChips} aria-label="Catalogue categories">
          <button aria-pressed={categoryId === "all"} onClick={() => updateCategory("all")} type="button">
            All
          </button>
          {categories.map((category) => (
            <button aria-pressed={categoryId === category.id} key={category.id} onClick={() => updateCategory(category.id)} type="button">
              {category.label.replace(" PCs", "")}
            </button>
          ))}
        </div>

        <details className={styles.filters}>
          <summary>Filters and sorting</summary>
          <div className={styles.filterBody}>
            <label>
              Condition
              <select value={conditionId} onChange={(event) => setConditionId(event.target.value)}>
                <option value="all">All conditions</option>
                {conditions.map((condition) => (
                  <option key={condition.id} value={condition.id}>{condition.label}</option>
                ))}
              </select>
            </label>
            <label>
              Sort
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="newest">Latest arrivals</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
            <label>
              Max budget
              <input inputMode="numeric" min="0" onChange={(event) => setMaxPrice(event.target.value)} placeholder="e.g. 10000" type="number" value={maxPrice} />
            </label>
            <label className={styles.checkRow}>
              <input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} />
              In stock only
            </label>
            <label className={styles.checkRow}>
              <input type="checkbox" checked={laybyOnly} onChange={(event) => setLaybyOnly(event.target.checked)} />
              Layby available
            </label>
          </div>
        </details>

        <div className={styles.grid}>
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isCompared={compareIds.includes(product.id)}
              onCompare={toggleCompare}
            />
          ))}
        </div>
        {filteredProducts.length === 0 ? (
          <div className={styles.empty}>
            <strong>No matching products</strong>
            <span>Try another category, condition, or search term.</span>
          </div>
        ) : null}
        {visibleProducts.length < filteredProducts.length ? (
          <button className={styles.showMore} type="button" onClick={() => setVisibleCount((current) => current + 6)}>
            Show more products
          </button>
        ) : null}
        <div className={styles.comparePanel}>
          <div>
            <strong>Compare tray</strong>
            <span>{comparedProducts.length ? "Compare price, warranty, condition, and branch stock." : "Select up to four products to compare."}</span>
          </div>
          {comparedProducts.length ? (
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Condition</th>
                  <th>Stock</th>
                  <th>Layby</th>
                </tr>
              </thead>
              <tbody>
                {comparedProducts.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{formatZmw(product.price)}</td>
                    <td>{getCondition(product.conditionId).label}</td>
                    <td>{totalStock(product)} units</td>
                    <td>{product.layby.available ? "Available" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
        </div>
      </div>
    </section>
  );
}
