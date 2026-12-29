/* ---------- Data: products yahan badlo (price live site se) ---------- */
const SITE = "https://www.couponorg.com";
const product = (title, slug, image, price, oldPrice) => ({
  title,
  href: `${SITE}/product/${slug}/`,
  image: `${SITE}/uploads/properties/${image}`,
  price,
  oldPrice,
});

export const PRODUCTS = {
  US: {
    symbol: "$",
    items: [
      product("Nexode 240W USB-C Cable with Digital Display", "ugreen-nexode-240w-usb-c-cable-with-digital-display", "6b0ad7dd3ad27.webp", 16.99, 22.99),
      product("Nexode Power Bank 25000mAh 200W", "ugreen-nexode-power-bank-25000mah-200w-with-smart-digital-display", "6b0ad9e4f10ad.webp", 84.99, 129.99),
      product("145W 25000mAh 3-Port Power Bank", "ugreen-145w-25000mah-3-port-power-bank", "6b0ada57c1c4a.webp", 59.98, 99.99),
      product("Nexode Pro 160W 5-Port USB-C Charger", "ugreen-nexode-pro-160w-5-port-usb-c-charger", "6b1f9fa55c38d.webp", 59.98, 89.99),
      product("M.2 NVMe SATA SSD Enclosure 10Gbps", "ugreen-m2-nvme-sata-ssd-enclosure-10gbps-usb-32-gen-2", "6b1fa05d63f84.webp", 26.99, 29.99),
      product("Nexode Pro 300W 8-Port GaN Desktop Charger", "ugreen-nexode-pro-300w-8-port-gan-desktop-charger", "6b1f9e9212862.webp", 199.99),
    ],
  },
  EU: {
    symbol: "€",
    items: [
      product("FineTrack Slim Smart Finder", "ugreen-finetrack-slim-smart-finder6b1fb56a5e726", "6b1fb56a585aa.webp", 19.99, 29.99),
      product("2 Pack USB-C to USB-C Cable 100W", "ugreen-2-pack-usb-c-to-usb-c-charger-cable-100w-power-delivery6b1fb5f8a8f0b", "6b1fb5f8a3828.avif", 9.99, 19.99),
      product("Nexode Pro Smart Display Charger 160W", "ugreen-nexode-pro-smart-display-charger-160w-4-port-gan-retractable-cable-app-control", "6b1fb6870b4e8.webp", 99.99, 129.99),
      product("USB-C to USB-C 100W 5A Cable (Nylon Braided)", "ugreen-usb-c-to-usb-c-100w-5a-charger-cable-nylon-braided", "6b1fb7489971b.avif", 9.99, 15.99),
      product("Nexode Power Bank 25000mAh 145W", "ugreen-nexode-power-bank-25000mah-145w", "6b0afa87c564d.webp", 69.99, 89.99),
      product("Nexode Air USB-C Charger 65W GaN", "ugreen-nexode-air-usb-c-charger-65w-gan", "6b0afd274383f.webp", 24.99, 34.99),
    ],
  },
};

/* Section ka heading aur store ka naam: brand badalna ho to yahin badlo */
export const SECTION = {
  brand: "UGREEN",
  title: "UGREEN Deals",
  text: "Chargers, power banks, cables and storage with the discount shown",
};