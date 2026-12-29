import { useState } from "react";

/* ---------- Data: yahan se text / links badlo ---------- */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Stores", href: "/stores" },
  { label: "Categories", href: "/categories" },
  { label: "Blogs", href: "/blogs", badge: "New" },
  { label: "Deals", href: "/deals" },
  { label: "Deals of the Day", href: "/deals-of-the-day", badge: "Hot" },
];

export const CATEGORIES = ["All", "Electronics", "Fashion", "Travel", "Food", "Beauty"];

/* ---------- Logic: state aur events ---------- */
export function useHeader(onSearch) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeLink, setActiveLink] = useState("Home");

  const handleSubmit = (event) => {
    event.preventDefault(); // page reload rokta hai
    onSearch?.({ category, query: query.trim() });
  };

  return {
    category, setCategory,
    query, setQuery,
    activeLink, setActiveLink,
    handleSubmit,
  };
}