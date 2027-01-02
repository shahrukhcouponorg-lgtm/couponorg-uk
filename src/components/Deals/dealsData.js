import { useState } from "react";

const SITE = "https://www.couponorg.com/uploads";
export const image = (file) => `${SITE}/properties/${file}`;

/* ---------- Affiliate links ---------- */
// US / DE wale: ShareAProfit ka redirect link
const pxf = (account, extra, url) =>
  `https://ugreen.pxf.io/c/${account}/2787919/31970?${extra}&u=${encodeURIComponent(`https://${url}`)}`;
const us = (path) => pxf("6084051", "subId1=691&sharedid=https://www.couponorg.com/", `us.ugreen.com/products/${path}`);
const de = (path) => pxf("6084051", "subId1=69801&sharedid=https://www.couponorg.com/", `de.ugreen.com/products/${path}`);

// EU aur NAS wale: live site jaisa direct tracking link
const direct = (url, clickId, shared = "https%3A%2F%2Fwww.couponorg.com%2F") =>
  `https://${url}${url.includes("?") ? "&" : "?"}irclickid=${clickId}&sharedid=${shared}&irpid=6084051&ircid=31970&im_rewards=&irgwc=1&afsrc=1&utm_source=impact&partner_name=ShareAProfit%20Affiliate%20Network&partner_id=6084051&utm_medium=affiliate`;
const eu = (path, id) => direct(`eu.ugreen.com/products/${path}`, `0A5xDBV5HxyZWATWQcTsa3-hUkr${id}X3G-Tk0`);
const nasUs = (path, id, key = "wlEyAtXKTxyZUBcWXd2RU3qxUkrRy") => direct(`ai.ugreen.com/products/${path}`, `${key}${id}X3G-Tk0`);
const nasEu = (path, id) => direct(`ai-eu.ugreen.com/products/${path}`, `2egRAnXKnxyZWHpS67z9J3nhUkrR${id}X3G-Tk0`, "");
const nasDe = (path, id) => direct(`ai-de.ugreen.com/products/${path}`, `2egRAnXKnxyZWHpS67z9J3nhUkrR${id}X3G-Tk0`);

/* ---------- Data: yahan badlo ----------
   [image file, title, purana price, naya price, % off, link] */
export const SECTIONS = [
  {
    id: "us", title: "Ugreen US Black Friday Deals", brand: "UGREEN", logo: "68c630ab58878.jpg", tags: ["us"],
    items: [
      ["6b0ad7dd3ad27.webp", "UGREEN Nexode 240W USB-C Cable with Digital Display", "$22.99", "$16.99", 26, us("ugreen-240w-usb-c-cable")],
      ["6b0ad9e4f10ad.webp", "UGREEN Nexode Power Bank 25000mAh 200W with Smart Digital Display", "$129.99", "$84.99", 35, us("ugreen-nexode-power-bank-25000mah-200w-with-smart-digital-display")],
      ["6b0ada57c1c4a.webp", "UGREEN 145W 25000mAh 3-Port Power Bank", "$99.99", "$59.98", 40, us("ugreen-145w-power-bank-for-laptop")],
      ["6b1f9e9212862.webp", "UGREEN Nexode Pro 300W 8-Port GaN Desktop Charger", "", "$199.99", 0, us("ugreen-nexode-300w-charger")],
      ["6b1f9fa55c38d.webp", "UGREEN Nexode Pro 160W 5-Port USB-C Charger", "$89.99", "$59.98", 33, us("ugreen-nexode-pro-160w-usb-c-charger")],
    ],
  },
  {
    id: "eu", title: "Ugreen EU Black Friday Deals", brand: "UGREEN EU", logo: "68b7de3194922.jpg", tags: ["eu"],
    items: [
      ["6b0afa87c564d.webp", "UGREEN Nexode Power Bank 25000mAh 145W", "€89.99", "€69.99", 22, eu("ugreen-145w-power-bank-for-laptop", "WikWU")],
      ["6b0afbe970579.webp", "UGREEN 2 Pack USB C to USB C Charger Cable 100W Power Delivery", "", "€14.99", 0, pxf("6196599", "subId1=862751&partnerpropertyid=7008204", "eu.ugreen.com/products/ugreen-2-pack-usb-c-to-usb-c-charger-cable-100w-65w-power-delivery")],
      ["6b0afd274383f.webp", "UGREEN Nexode Air USB-C Charger (65W, GaN)", "€34.99", "€24.99", 29, pxf("6084051", "subId1=69311&sharedid=https://www.couponorg.com/", "eu.ugreen.com/products/nexode-air-usb-c-charger-65w-gan")],
      ["6b0c17a82e60f.webp", "UGREEN MagFlow Pro Magnetic Power Bank (10000mAh, Qi2 25W, 45W Built-in USB-C Cable)", "€129.99", "€105.99", 18, eu("magflow-pro-magnetic-power-bank-10000mah-qi2-25w", "Wi3Vg")],
      ["6b1fb56a585aa.webp", "UGREEN FineTrack Slim Smart Finder", "€29.99", "€19.99", 33, eu("ugreen-finetrack-slim-smart-finder", "Wi22s")],
      ["6b1fb6870b4e8.webp", "UGREEN Nexode Pro Smart Display Charger (160W, 4-Port, GaN, Retractable Cable)", "€129.99", "€99.99", 23, eu("nexode-pro-160w-smart-display-charger-with-retractable-cable", "Wizz8")],
    ],
  },
  {
    id: "nas-us", title: "Ugreen NAS US Black Friday Deals", brand: "Ugreen Nas US", logo: "6b08328aea34b.png", tags: ["us", "nas"],
    items: [
      ["6b0bdc7ae89d1.webp", "UGREEN NASync DXP4800 Pro", "$799.99", "$639.99", 20, nasUs("ugreen-nasync-dxp4800-pro-4-bay-nas?variant=46626674147522", "J2M")],
      ["6b0bdd492945a.webp", "UGREEN NASync DXP4800 Plus", "$729.99", "$619.99", 15, nasUs("ugreen-nasync-dxp4800-plus-nas-storage?variant=45573994512578", "JSQ")],
      ["6b0bde2f241a7.webp", "UGREEN NASync DXP2800", "$439.99", "$379.99", 14, nasUs("ugreen-nasync-dxp2800-nas-storage?variant=45574141509826", "ORI")],
      ["6b0bdedca3867.webp", "UGREEN NASync DH2300", "$269.99", "$209.99", 22, nasUs("ugreen-nasync-dh2300-nas-storage?variant=45841636786370", "LUA")],
      ["6b0bdf8cb8066.webp", "UGREEN NASync DXP4800 GT", "$729.99", "$527.99", 28, nasUs("ugreen-nasync-dxp4800-gt-4-bay-nas-storage?variant=47727953117378", "IzY")],
      ["6b0be01e6bfca.webp", "UGREEN NASync DH4300 Plus", "$439.99", "$373.99", 15, nasUs("ugreen-nasync-dh4300-plus-nas-storage?variant=45573985140930", "IQE")],
      ["6b0bef08765ef.webp", "UGREEN NAS UPS US2000 72W DC Battery Backup and Surge Protector", "$79.99", "$69.99", 13, nasUs("ugreen-nas-72w-dc-uninterruptible-power-supply?_pos=1", "7RM", "2egRAnXKnxyZWHpS67z9J3nhUkrRy")],
    ],
  },
  {
    id: "de", title: "Ugreen DE Black Friday Deals", brand: "UGREEN DE", logo: "68b7de2969a32.jpg", tags: ["de"],
    items: [
      ["6b1fe0220c27c.avif", "UGREEN Nexode Powerbank 25000mAh 145W", "€99.99", "€56.99", 43, de("ugreen-nexode-power-bank-25000-mah-145-w")],
      ["6b1fdd21bf46c.avif", "UGREEN USB-C Autoladegerät (130W, 3-Ports)", "€40.99", "€29.99", 27, de("ugreen-130w-usb-c-kfz-autoladegerat-3-ports")],
      ["6b1fdd7b40c55.avif", "UGREEN USB-C Ladegerät (100W, 4-Ports, GaN)", "€49.99", "€35.99", 28, de("ugreen-100-w-usb-c-gan-ladegerat-mit-4-ports")],
      ["6b1fddd750b31.avif", "UGREEN Nexode Pro Smart-Display-Ladegerät (160 W, 4 Anschlüsse, GaN)", "€129.99", "€99.98", 23, de("nexode-pro-160w-smart-display-ladegeraet-mit-ausziehbarem-kabel")],
      ["6b1fdea7e673e.avif", "UGREEN Nexode PowerBank 25000mAh 200W", "€109.99", "€76.98", 30, de("ugreen-nexode-powerbank-200w-25000mah")],
      ["6b1fdf2ebbf19.avif", "UGREEN 48000mAh 300W Tragbare Powerbank", "€199.99", "€139.99", 30, de("ugreen-300w-48000mah-tragbares-ladegert-powerbank")],
      ["6b1fe1135bf99.avif", "UGREEN 100W USB-C auf USB-C Ladekabel (2 Stück)", "€12.99", "€11.69", 10, de("ugreen-100-w-usb-c-auf-usb-c-ladekabel-2-stuck")],
    ],
  },
  {
    id: "nas-eu", title: "Ugreen NAS EU Black Friday Deals", brand: "Ugreen Nas EU", logo: "6b09f8657b187.png", tags: ["eu", "nas"],
    items: [
      ["6b0bf51772883.webp", "UGREEN NASync DXP4800 Pro", "€799.99", "€599.99", 25, nasEu("ugreen-nasync-dxp4800-pro-4-bay-nas", "UxVg")],
      ["6b0bf59cbaa56.webp", "UGREEN NASync DXP4800 Plus", "€729.99", "€519.99", 29, nasEu("ugreen-nasync-dxp4800-plus-nas-storage?variant=44593284284623", "U23w")],
      ["6b0bf60a021d1.webp", "UGREEN NASync DXP2800 GT", "€509.99", "€399.99", 22, nasEu("ugreen-nasync-dxp2800-gt-2-bay-nas-storage?variant=45104088121551", "U2QQ")],
      ["6b0bf6983331c.webp", "UGREEN NASync DH2300", "€246.99", "€189.99", 23, nasEu("ugreen-nasync-dh2300-nas-storage?variant=44622258208975", "UzwI")],
      ["6b0bf702ac3ca.webp", "UGREEN NASync DXP4800 GT", "€659.99", "€499.99", 24, nasEu("ugreen-nasync-dxp4800-gt-4-bay-nas-storage?variant=45104087761103", "UzQA")],
      ["6b0bf7dbbc2aa.webp", "UGREEN NASync DH4300 Plus", "€439.99", "€309.99", 30, nasEu("ugreen-nasync-dh4300-plus-nas-storage?variant=44593289265359", "Uw1k")],
    ],
  },
  {
    id: "nas-de", title: "Ugreen NAS DE Black Friday Deals", brand: "Ugreen Nas DE", logo: "6b0908f868223.png", tags: ["de", "nas"],
    items: [
      ["6b0beffadb9ec.webp", "UGREEN NASync DXP4800 Pro 144TB 4-Bay NAS", "€799.99", "€599.99", 25, nasDe("ugreen-nasync-dxp4800-pro-4-bay-nas", "y4Rc")],
      ["6b0bf0ce91b6b.webp", "UGREEN NASync DXP4800 Plus 4-Bay 10GbE NAS", "€729.99", "€519.99", 29, nasDe("ugreen-nasync-dxp4800-plus-network-attached-storage?variant=51402170564839", "y934")],
      ["6b0bf15672633.webp", "UGREEN NASync DXP2800 GT 2-Bay 80TB NAS", "€509.99", "€399.99", 22, nasDe("ugreen-nasync-dxp2800-gt-2-bay-nas-storage?variant=52118908567783", "y-0A")],
      ["6b0bf1f16dd68.webp", "UGREEN NASync DH2300 2-Bay 64TB NAS", "€246.99", "€199.99", 19, nasDe("ugreen-nasync-dh2300-nas-speicher?variant=51475717816551", "y-R8")],
      ["6b0bf29155cd4.webp", "UGREEN NASync DXP4800 GT 4-Bay 144TB NAS", "€659.99", "€499.99", 24, nasDe("ugreen-nasync-dxp4800-gt-4-bay-nas-storage?variant=52118906241255", "y6wg")],
      ["6b0bf31919bba.webp", "UGREEN NASync DH4300 Plus 4-Bay 128TB NAS", "€439.99", "€309.99", 30, nasDe("ugreen-nasync-dh4300-plus-network-attached-storage?variant=51402176037095", "y6Qs")],
      ["6b0bf42e31914.webp", "UGREEN NAS 72W DC USV unterbrechungsfreie Stromversorgung", "€79.99", "€59.99", 25, nasDe("ugreen-nas-72w-dc-uninterruptible-power-supply?variant=52892572975335", "U0Xk")],
    ],
  },
];

export const logoUrl = (file) => `${SITE}/stores/${file}`;

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "us", label: "US" },
  { id: "eu", label: "EU" },
  { id: "de", label: "DE" },
  { id: "nas", label: "NAS" },
];

/* ---------- Logic: filter ---------- */
export function useDeals() {
  const [filter, setFilter] = useState("all");
  const sections = filter === "all" ? SECTIONS : SECTIONS.filter((s) => s.tags.includes(filter));
  return { filter, setFilter, sections };
}