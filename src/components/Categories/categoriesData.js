import { useState } from "react";

const BASE = "https://www.couponorg.com/coupon";
export const link = (slug) => `${BASE}/${slug}/`;

/* ---------- Data: yahan badlo ----------
   subs: "Name:slug" ko | se alag karo */
const MAIN = [
  ["Electronics", "electronics", "#e6f2fd", "#1565c0", "M4 5h16v11H4zM2 20h20",
    "Computer accessories:computer-accessories|Washing Machine:washing-machine|Air conditioners:air-conditioners|Camera:camera|Tablets:tablets|Headphones:headphones|Mobile:mobile"],
  ["Fashion", "fashion", "#fdeaf2", "#b0215e", "M8 3l-5 4 3 4 2-1v11h8V10l2 1 3-4-5-4a4 4 0 0 1-8 0z",
    "Footwear:footwear|Clothing:clothing|Eyewear:eyewear|Watches:watches|T-shirts:t-shirts|Shirts:shirts|Lingerie:lingerie|Belts:belts|Glasses:glasses"],
  ["Travel", "travel", "#e3f6f4", "#0b6e66", "M22 3L2 11l7 3 3 7zM9 14l13-11",
    "Flight:flight|Hotel:hotel|Cab:cab|Bus:bus|Holiday packages:holiday-packages|Bike Rental:bike-rental|Railway Bookings:railway-bookings|Self Drive Cars:self-drive-cars"],
  ["Food & Grocery", "FoodGrocery", "#fff0e0", "#a24b00", "M3 4h2l2.5 11h11L21 7H6M9 20h.01M17 20h.01",
    "Food Ordering:food-ordering|Pizza:pizza|Grocery:grocery|Restaurants:restaurants"],
  ["Health & Wellness", "healthandwellness", "#e7f6ea", "#1b7a38", "M12 21C-4 11 6-2 12 7c6-9 16 4 0 14z",
    "Nutrition:nutrition|Personal care:personal-care|Sexual wellness:sexual-wellness"],
  ["Education", "Education", "#efeafd", "#4b2bb5", "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5",
    "Books:books|Courses:courses|Online Certificates:online-certificates"],
  ["Gifts", "gifts", "#fdecec", "#b3261e", "M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C8 7 6 3 9 3s3 4 3 4 0-4 3-4 1 4-3 4",
    "Personalized Gifts:personalized-gifts|Flowers:flowers"],
  ["Beauty", "beauty", "#fdeaf2", "#b0215e", "M9 10h6v11H9zM10 10V6l4-3v7", "Hair dryers:hair-dryers"],
  ["Furniture", "furniture", "#f3ede6", "#73502a", "M5 11V6h14v5M3 11h18v6H3zM5 17v3M19 17v3", "Mattress:mattress"],
  ["Recharge", "recharge", "#fff6d6", "#7d5a00", "M13 2L4 14h7l-1 8 9-12h-7z", "DTH Recharge:dth-recharge"],
  ["Hosting", "hosting", "#e6f2fd", "#1565c0", "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01", "Domain:domain"],
];

const MORE = [
  ["Laptop", "laptop", "M5 5h14v10H5zM2 19h20"],
  ["Banking & Finance", "BankingFinance", "M3 9l9-5 9 5zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"],
  ["Bags", "bags", "M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2"],
  ["Home & Kitchen", "home-kitchen", "M3 11l9-8 9 8M5 10v11h14V10"],
  ["Jewelry", "jewelry", "M6 3h12l4 6-10 12L2 9zM2 9h20"],
  ["Software and Antivirus", "software-and-antivirus", "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4"],
  ["Movie tickets", "movie-tickets", "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 7v10"],
  ["Supplements", "suppliments", "M7 3h10v4H7zM8 7h8l1 3v11H7V10z"],
  ["Adult", "adult", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12h8M12 8v8"],
  ["Cake", "cake", "M4 21h16M5 21v-9h14v9M5 16h14M12 12V8M12 5h.01"],
  ["Kids Clothing", "kids-clothing", "M8 3l-5 4 3 3 2-1v8l4 4 4-4V9l2 1 3-3-5-4z"],
  ["Kids Toys", "Kids-toys", "M4 13h7v8H4zM13 13h7v8h-7zM8.5 5h7v8h-7z"],
  ["Medicines", "medicines", "M5 14l9-9a3.5 3.5 0 0 1 5 5l-9 9a3.5 3.5 0 0 1-5-5zM9.5 9.5l5 5"],
  ["Entertainment", "entertainment", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10 8l6 4-6 4z"],
  ["Insurance", "insurance", "M12 3a9 9 0 0 0-9 9h18a9 9 0 0 0-9-9zM12 12v7a2 2 0 0 0 4 0"],
  ["Pets", "pets", "M8 9h.01M16 9h.01M5 13h.01M19 13h.01M8 19c0-3 2-5 4-5s4 2 4 5c-2 2-6 2-8 0z"],
  ["Tools", "tools", "M14 6a4 4 0 0 0 5 5l-9 9a2.5 2.5 0 0 1-4-4l9-9zM14 6l3-3"],
];

export const QUICK = ["Electronics", "Fashion", "Travel", "Food", "Health"];

/* ---------- Logic: search filter ---------- */
export function useCategories() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const main = MAIN.map(([name, slug, tint, ink, icon, rows]) => {
    const all = rows.split("|").map((row) => {
      const [sub, subSlug] = row.split(":");
      return { name: sub, href: link(subSlug) };
    });
    const own = name.toLowerCase().includes(q);
    const subs = own ? all : all.filter((s) => s.name.toLowerCase().includes(q));
    const countLabel = all.length === 1 ? "1 subcategory" : `${all.length} subcategories`;
    return { name, href: link(slug), tint, ink, icon, subs, countLabel, show: own || subs.length > 0 };
  }).filter((c) => c.show);

  const more = MORE.filter(([name]) => name.toLowerCase().includes(q))
    .map(([name, slug, icon]) => ({ name, href: link(slug), icon }));

  return { query, setQuery, main, more };
}