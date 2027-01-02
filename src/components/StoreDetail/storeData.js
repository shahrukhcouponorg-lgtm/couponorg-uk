import { useState } from "react";
import { findStore } from "../Stores/stores.js";

const SITE = "https://www.couponorg.com";
const logoUrl = (file) => `${SITE}/uploads/stores/${file}`;

/* ---------- Brand data: yahan badlo ----------
   "OFF~type~title~used~slug"   type: C = coupon, O = offer, P = product */
const BRANDS = {
  "1800gotjunk": {
    name: "1-800-GOT-JUNK?",
    logo: "68ad3e3bc192d.jpg",
    offers: [
      "7% OFF~C~7% Off Junk Removal Services~9140~7-off-junk-removal-services",
      "25% OFF~C~25% Off Junk Removal Services Orders~9999~25-off-junk-removal-services-orders",
      "Hot Deal~O~Schedule your appointment~5412~schedule-your-appointment",
      "Hot Deal~O~Get a free estimate~8974~get-a-free-estimate",
      "Hot Deal~O~Point and watch your junk disappear~8941~point-and-watch-your-junk-disappear",
      "Hot Deal~O~Same Day Services~8451~same-day-services",
      "Hot Deal~O~There’s no need to move anything—we’ll do all the lifting, loading, and cleanup~8140~theres-no-need-to-move-anything-well-do-all-the-lifting-loading-and-cleanup",
    ],
  },
  "amazon": {
    name: "Amazon",
    logo: "6412e4b35b962.png",
    offers: [
      "~P~BENGOO G9000 Stereo Gaming Headset for PS4 PC Xbox One PS5~~bengoo-g9000-stereo-gaming-headset-for-ps4-pc-xbox-one-ps5",
      "~P~Dacoity Gaming Keyboard, 104 Keys All-Metal Panel, Rainbow LED Backlit~~dacoity-gaming-keyboard-104-keys-all-metal-panel-rainbow-led-backlit-quiet-computer-keyboard",
      "~P~Razer DeathAdder Essential Gaming Mouse: 6400 DPI Optical Sensor~~razer-deathadder-essential-gaming-mouse-6400-dpi-optical-sensor",
      "~P~High-Back Gaming Chair PC Office Chair Computer Racing Chair~~high-back-gaming-chair-pc-office-chair-computer-racing-chair",
      "~P~Apple Pencil (2nd Generation)~~apple-pencil-2nd-generation",
      "~P~Smart Watch for Men Women, 2022 Fitness Tracker 1.69\" Touch Screen~~smart-watch-for-men-women-2022-fitness-tracker-169-touch-screen-smartwatch-fitness-watch-25-sports",
      "~P~Hey Dude Women's Wendy Lace-Up Loafers~~hey-dude-womens-wendy-lace-up-loafers",
      "~P~Invicta Men's Pro Diver Stainless Steel Quartz Watch~~invicta-mens-pro-diver-stainless-steel-quartz-watch",
    ],
  },
  "nike": {
    name: "Nike",
    logo: "641477602dace.png",
    offers: [
      "40% OFF~O~Shop Men's Running Shoes And Save Upto 40% OFF~321~shop-mens-running-shoes-and-save-upto-40-off",
      "40% OFF~O~Save Upto 40% OFF on New Arrivals~301~save-upto-40-off-on-new-arrivals-64147aa375c45",
      "35% OFF~O~Shop Featured Shoes And Save Upto 35% OFF~298~shop-featured-shoes-and-save-upto-35-off",
      "35% OFF~O~Get Upto 35% OFF on Women Shoes~274~get-upto-35-off-on-women-shoes",
      "45% OFF~O~Shop Kids Shoes And Save Upto 45% OFF~254~shop-kids-shoes-and-save-upto-45-off",
      "60% OFF~O~Shop From Sale And Save Upto 60% OFF~265~shop-from-sale-and-save-upto-60-off-64147aa37bf27",
      "33% OFF~O~Get Your Custom Sneakers And Save Upto 33% OFF~~get-your-custom-sneakers-and-save-upto-33-off",
    ],
  },
  "adidas": {
    name: "Adidas",
    logo: "6415b69f74eb2.png",
    offers: [
      "30% OFF~C~Extra 30% OFF On Sale Styles~324~extra-30-off-on-sale-styles",
      "Hot Deal~O~Adidas Nmd Sakura Pink Sequins Nnd019 For Only $360.00~321~adidas-nmd-sakura-pink-sequins-nnd019-for-only-36000",
      "Best Offer~O~ADIDAS YEEZY BOOST 350 V2 ZEBRA For Only $360.00~301~adidas-yeezy-boost-350-v2-zebra-yz350v2-010-for-only-36000",
      "15% OFF~O~15% off First Order with adiClub Membership Program + Free Shipping~298~15-off-first-order-with-adiclub-membership-program-free-shipping",
      "30% OFF~O~30% off any order for Military, Healthcare & Community Heroes~274~30-off-any-order-for-military-healthcare-community-heroes",
      "65% OFF~O~Up to 65% off Sale Styles~215~up-to-65-off-sale-styles",
      "50% OFF~O~Up to 50% off Sale Items with Mid-Season Sale~199~up-to-50-off-sale-items-with-mid-season-sale",
      "20% OFF~O~20% off Soccer Gear for adiClub Members~145~20-off-soccer-gear-for-adiclub-members",
    ],
  },
  "booking": {
    name: "Booking.com",
    logo: "63eb6aa232b1e.png",
    offers: [
      "Hot Deal~C~Free Cancellation On Select Hotel Bookings~483~free-cancellation-on-select-hotel-bookings",
      "10% OFF~C~10% Off Travel Bookings~468~10-off-travel-bookings",
      "$25 OFF~C~$25% Off Hotel Stays For New Customers~468~25-off-hotel-stays-for-new-customers",
      "10% OFF~C~10% Off Your Order~568~10-off-your-order-674057bc5442b",
      "25% OFF~C~Upto 25% Off Your Order~654~upto-25-off-your-order",
      "15% OFF~O~Save 15% Off On Getaway Deals~398~get-25-off-on-selected-booking",
      "25% OFF~O~Book Your First Flight And Save Upto 25% Off~398~book-your-first-flight-and-save-upto-25",
      "25% OFF~O~Save Upto 25% Off On Hotel Booking~365~save-upto-25-on-hotel-booking",
    ],
  },
  "samsung": {
    name: "Samsung",
    logo: "64898b931e23b.png",
    offers: [
      "15% OFF~C~Flat 15% OFF On All Order Site-Wide~398~flat-15-off-on-all-order-site-wide-64898ba8209ba",
      "20% OFF~C~Save Upto 20% On First Order~387~save-upto-20-on-first-order-64898ba8231f9",
      "30% OFF~O~Shop From Mobile And Save Upto 30%~376~shop-from-mobile-and-save-upto-30",
      "25% OFF~O~Get Upto 25% Off On New Launches~376~get-upto-25-off-on-new-launches",
      "35% OFF~O~Upto 35% OFF On TV & Audio~365~upto-35-off-on-tv-audio",
      "~P~Galaxy Z Fold5~~galaxy-z-fold5",
      "~P~Galaxy S23+~~galaxy-s23",
      "~P~Galaxy S23~~galaxy-s2364ca015d9f703",
    ],
  },
  "expedia": {
    name: "Expedia",
    logo: "656440059a0fe.png",
    offers: [
      "15% OFF~C~Get 15% OFF On Your First Booking~387~get-15-off-on-your-first-booking-6564464e23ede",
      "Hot Deal~O~Fun in the sun is back let the summer vacations begin~389~fun-in-the-sun-is-back-let-the-summer-vacations-begin",
      "25% OFF~O~Save 25% Off on Worldwide Hotel bookings~654~save-25-off-on-worldwide-hotel-bookings",
      "Hot Deal~O~Make it an easy escape with hotels near you~391~make-it-an-easy-escape-with-hotels-near-you",
      "35% OFF~O~Flat 35% Off plus free breakfast on selected Hotels~568~flat-35-off-plus-free-breakfast-on-selected-hotels",
      "50% OFF~O~50% Off on international selected rooms~468~50-off-on-international-selected-rooms",
      "Hot Deal~O~Plan ahead with peace of mind. Explore flexible hotel booking options~395~plan-ahead-with-peace-of-mind-explore-flexible-hotel-booking-options",
      "25% OFF~O~25% Off on Hotels + Extra 20 Off on Car Rentals~468~25-off-on-hotels-extra-20-off-on-car-rentals",
    ],
  },
  "aliexpress": {
    name: "AliExpress",
    logo: "640b1b79e7397.png",
    offers: [
      "$10 OFF~C~New User Get $10 Off Purchases Over $40+ Sitewide~398~new-user-get-10-off-purchases-over-40-sitewide",
      "$4 OFF~C~Get $4 Off Purchases Over $10+ Sitewide~387~get-4-off-purchases-over-10-sitewide",
      "$3 OFF~C~Flat $3 Off On Orders Over $29~376~flat-3-off-on-orders-over-29",
      "$30 OFF~C~$30 Off On Orders Over $239~365~30-off-on-orders-over-239",
      "$80 OFF~C~Flat $80 Off On Orders Over $599~354~flat-80-off-on-orders-over-599",
      "82% OFF~O~Enjoy Upto 82% Off On New Arrivals~341~enjoy-upto-82-off-on-new-arrivals",
      "$4 OFF~C~Get $4 Off On Order Above $10~9999~get-4-off-on-order-above-10",
      "Hot Deal~O~Best Sellers Starting From $37.37~9140~best-sellers-starting-from-3737",
    ],
  },
};

export const POPULAR_LOGOS = [
  ["Kohler", "kohler", "6569b1e17c05f.png"],
  ["Interior Define", "interiordefine", "67e3cbbb52246.png"],
  ["iolo", "iolo", "6461d93a77a54.png"],
  ["AppSumo", "appsumo", "6419b60ec0dc3.png"],
  ["Oral-B", "oral-b", "665ac6c16b922.png"],
  ["Scheels", "scheels", "6b07fb372013f.png"],
  ["Dagne Dover", "dagnedover", "64e5a849122f1.png"],
  ["Splits59", "splits59", "682c748de5400.png"],
  ["Doheny's", "dohenys", "682c67891f47a.png"],
  ["Gravastar", "gravastar", "682c5dba3023e.png"],
  ["Collars & Co", "collarsandco", "681482472018f.png"],
  ["Mansur Gavriel", "mansurgavriel", "682d8d6dddbc8.png"],
  ["Grilla Grills", "grillagrills", "680200f0aac51.png"],
  ["Stadium Goods", "stadiumgoods", "67517fc079db0.png"],
  ["Aimee Kestenberg", "aimeekestenberg", "6807632824cad.png"],
  ["Lenovo", "lenovo", "63ea8c04cef4b.png"],
].map(([name, slug, file]) => ({ name, href: `/stores/${slug}`, logo: logoUrl(file) }));

/* Sidebar banners: apni image ho to image: "/banners/adobe.png" likh do */
export const BANNERS = [
  { brand: "Adobe", title: "Flat 20% Off", text: "Artisan Unlimited Plan", color: "#b45309", href: "/stores", image: "" },
  { brand: "UGREEN", title: "Up to 35% Off", text: "Nexode Power Bank", color: "#0f7a4f", href: "/stores", image: "" },
];

const TYPES = { C: "coupon", O: "offer", P: "product" };

/* Dummy offers: jin brands ka data nahi hai unke liye.
   Sirf "npm run dev" mein dikhte hain, live build mein nahi. */
const DUMMY = [
  "7% OFF~coupon~7% Off Your Order~9140",
  "25% OFF~coupon~25% Off Sitewide Orders~9999",
  "~offer~Schedule your appointment~5412",
  "~offer~Get a free estimate~8974",
  "~offer~Same Day Services~8451",
];

/* Coupon codes: "offer-slug": "CODE". Naya code yahan add karo. */
const CODES = {
  "7-off-junk-removal-services": "1019",
  "25-off-junk-removal-services-orders": "VISAREWARDS25",
};

export function getBrand(slug) {
  const brand = BRANDS[slug];
  const listed = findStore(slug);
  const liveUrl = `${SITE}/coupon/${slug}/`;
  const real = (brand?.offers || []).map((row) => {
    const [off, type, title, used, path] = row.split("~");
    return {
      off, type: TYPES[type], title, used,
      code: CODES[path] || "",
      href: `/coupon/${slug}/${path}`,
      liveHref: `${SITE}/coupon/coupon-code/${path}/`,
    };
  });
  const dummy = DUMMY.map((row, i) => {
    const [off, type, title, used] = row.split("~");
    return {
      off, type, title, used,
      code: type === "coupon" ? `SAMPLE${parseInt(off, 10) || 10}` : "",
      href: `/coupon/${slug}/dummy-${i}`,
      liveHref: liveUrl,
    };
  });
  return {
    slug,
    name: brand?.name || listed?.name || slug,
    logo: brand?.logo ? logoUrl(brand.logo) : "",
    liveUrl,
    offers: brand ? real : import.meta.env.DEV ? dummy : [],
  };
}

/* ---------- Tabs + See Details ---------- */
export function useStoreDetail(offers) {
  const [tab, setTab] = useState("all");
  const [openId, setOpenId] = useState(null);
  const count = (type) => offers.filter((o) => o.type === type).length;
  const tabs = [
    { id: "all", label: "All", total: offers.length },
    { id: "coupon", label: "Coupon", total: count("coupon") },
    { id: "offer", label: "Offer", total: count("offer") },
    { id: "product", label: "Product", total: count("product") },
  ];
  const list = tab === "all" ? offers : offers.filter((o) => o.type === tab);
  const toggle = (id) => setOpenId((current) => (current === id ? null : id));
  return { tab, setTab, tabs, list, openId, toggle };
}

export function useSubscribeBox() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const submit = (e) => {
    e.preventDefault();
    // TODO: yahan apni subscribe API lagao
    setMessage("Subscribe API abhi connect nahi hai.");
  };
  return { email, setEmail, message, submit };
}