import { useState } from "react";
import { findCategory } from "./categoryInfo.js";
import { CATEGORY_STORES, STORES } from "./categoryStores.js";

const storesOf = (slug) => (CATEGORY_STORES[slug] || []).map((i) => STORES[i]);

export function useCategoryDetail(slug) {
  const category = findCategory(slug);
  const [active, setActive] = useState(category?.active || "");
  const [query, setQuery] = useState("");

  const current = active || category?.slug;
  const all = category ? storesOf(current) : [];
  const q = query.trim().toLowerCase();
  const stores = all.filter((s) => s.name.toLowerCase().includes(q));
  const total = category ? storesOf(category.slug).length : 0;
  const label = category?.subs.find((s) => s.slug === active)?.name || category?.name;

  return { category, active, setActive, query, setQuery, stores, total, count: all.length, label };
}