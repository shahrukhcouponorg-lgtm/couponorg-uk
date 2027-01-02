import { useState } from "react";

const SITE = "https://www.couponorg.com";
export const image = (file) => `${SITE}/uploads/blogs/${file}.png`;
export const postUrl = (slug) => `${SITE}/coupon/blog/${slug}/`;
export const pageUrl = (n) => (n === 1 ? "/blogs" : `${SITE}/blogs?page=${n}`);

export const CATEGORIES = [
  ["Education", "education"], ["Electronics", "electronics"], ["Fashion", "fashion"],
  ["Food", "food"], ["Furniture", "furniture"], ["Health & Beauty", "health-beauty"],
  ["Shopping", "shopping"], ["Software", "software"], ["Travel", "travel"],
].map(([name, slug]) => ({ name, href: `${SITE}/blogs/category/${slug}/` }));

export const PAGES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "...", 27, 28];

/* [image file, title, url slug] */
const POSTS = [
  ["699987ea8db51", "How to Choose the Perfect Dress For Special Occasion", "how-to-choose-the-perfect-dress-for-special-occasion"],
  ["69996b59e96d6", "Essential Wedding Accessories for Every Bride", "essential-wedding-accessories-for-every-bride"],
  ["6996ee6e6da4b", "How to Find the Right Dress for the Mother of the Bride", "how-to-find-right-dress-for-the-mother-of-the-bride"],
  ["6996db76680c2", "A Guide to Flower Girl Dresses That Match Wedding Themes", "a-guide-to-flower-girl-dresses-that-match-wedding-themes"],
  ["698eef015819f", "The Ultimate Chicago Events and Activities Guide", "the-ultimate-chicago-events-and-activities-guide"],
  ["698edcee112ff", "How to Find the Best Events Happening in US This Weekend", "how-to-find-best-events-happening-in-us-this-weekend"],
  ["698ed909e4166", "Weekend Event Guide: What to Do in San Francisco", "weekend-event-guide-what-to-do-in-san-francisco"],
  ["698ed12e0a6e5", "A Complete Guide to Entertainment Events in NYC", "a-complete-guide-to-entertainment-events-in-nyc"],
  ["698eccd2e6bd7", "Weekend Event Guide for Families in Seattle", "weekend-event-guide-for-families-in-seattle"],
  ["698ec3942b1d1", "Top Event Ideas to Try in Los Angeles This Weekend", "top-event-ideas-to-try-in-los-angeles-this-weekend"],
  ["698eb82fc2ed4", "How to Stay Updated on US Local Events and Activities", "how-to-stay-updated-on-us-local-events-and-activities"],
  ["698eb3f9996fe", "Best Local Event Ideas for a Fun Weekend in Austin", "best-local-event-ideas-for-a-fun-weekend-in-austin"],
];

export function useBlogs() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const posts = POSTS.filter(([, title]) => title.toLowerCase().includes(q)).map(
    ([file, title, slug]) => ({ title, img: image(file), href: postUrl(slug) })
  );
  return { query, setQuery, posts };
}