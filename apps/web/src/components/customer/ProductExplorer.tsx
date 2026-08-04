"use client";

import { useMemo, useState } from "react";
import type { Branch, Category, Product, ProductCondition } from "@plugtechzm/shared";
import { getCondition, totalStock } from "@plugtechzm/shared";
import { ProductCard } from "./ProductCard";
import styles from "./ProductExplorer.module.css";

type ProductExplorerProps = {
  products: Product[];
  categories: Category[];
  conditions: ProductCondition[];
  branches: Branch[];
};

export function ProductExplorer({ products, categories, conditions, branches }: ProductExplorerProps) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [conditionId, setConditionId] = useState("all");
  const [laybyOnly, setLaybyOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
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

        return (
          (query.trim() === "" || searchable.includes(query.toLowerCase())) &&
          (categoryId === "all" || product.categoryId === categoryId) &&
          (conditionId === "all" || product.conditionId === conditionId) &&
          (!laybyOnly || product.layby.available) &&
          (!inStockOnly || totalStock(product) > 0)
        );
      })
      .toSorted((a, b) => {
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        if (sort === "newest") return b.releaseYear - a.releaseYear || a.arrivalRank - b.arrivalRank;
        if (sort === "rating") return b.rating - a.rating;
        return Number(b.featured) - Number(a.featured) || a.dealRank - b.dealRank;
      });
  }, [categoryId, conditionId, inStockOnly, laybyOnly, products, query, sort]);

  const comparedProducts = compareIds.map((id) => products.find((product) => product.id === id)).filter(Boolean) as Product[];

  function toggleCompare(productId: string) {
    setCompareIds((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId);
      return [productId, ...current].slice(0, 4);
    });
  }

  return (
    <section className={styles.wrapper} id="catalog" aria-labelledby="catalog-title">
      <aside className={styles.filters} aria-label="Catalog filters">
        <div className={styles.filterHeader}>
          <strong>Filters</strong>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategoryId("all");
              setConditionId("all");
              setLaybyOnly(false);
              setInStockOnly(false);
              setSort("featured");
            }}
          >
            Reset
          </button>
        </div>
        <label>
          Search
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="iPhone, 16GB RAM, Wi-Fi 6" />
        </label>
        <label>
          Category
          <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.label}</option>
            ))}
          </select>
        </label>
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
        <label className={styles.checkRow}>
          <input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} />
          In stock only
        </label>
        <label className={styles.checkRow}>
          <input type="checkbox" checked={laybyOnly} onChange={(event) => setLaybyOnly(event.target.checked)} />
          Layby available
        </label>
      </aside>

      <div className={styles.catalog}>
        <div className={styles.heading}>
          <div>
            <p>Customer storefront</p>
            <h2 id="catalog-title">Featured electronics</h2>
          </div>
          <span>{filteredProducts.length} products found</span>
        </div>
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              branches={branches}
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
                    <td>ZMW {product.price.toLocaleString("en-ZM")}</td>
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
