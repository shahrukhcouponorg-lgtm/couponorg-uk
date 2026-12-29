import { useEffect, useRef, useState } from "react";

/* Kaunsa tab khula hai, aur agla tab */
export function useAboutTabs(count) {
  const [active, setActive] = useState(0);
  const next = () => setActive((i) => (i + 1) % count);
  return { active, setActive, next };
}




/* Ek time par ek hi sawaal khula rehta hai */
export function useFaq(first = 0) {
  const [open, setOpen] = useState(first);
  const toggle = (i) => setOpen((current) => (current === i ? -1 : i));
  return { open, toggle };
}




/* Apni backend API ka URL yahan daalo, jaise "/api/subscribe" */
const SUBSCRIBE_URL = "";

export function useSubscribe() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();

    if (!SUBSCRIBE_URL) {
      setStatus("error");
      setMessage("Subscription is not available yet.");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch(SUBSCRIBE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!response.ok) throw new Error();
      setStatus("success");
      setMessage("Thanks for subscribing!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return { email, setEmail, status, message, submit };
}




/* Endless slider ka logic. Slides 3 baar repeat hoti hain: [copy][asli][copy] */
export function useSlider(count, delay = 4000) {
  const [index, setIndex] = useState(count + (3 % count)); // 4th banner se shuru
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);

  const move = (step) => {
    setAnimate(true);
    // bahut tez click par slider copies se bahar na jaye
    setIndex((i) => (i + step < 1 || i + step > count * 3 - 3 ? i : i + step));
  };
  const next = () => move(1);
  const prev = () => move(-1);
  const goTo = (i) => {
    setAnimate(true);
    setIndex(count + i);
  };

  // Autoplay (mouse upar ho to ruk jata hai)
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(next, delay);
    return () => clearInterval(timer);
  }, [paused, delay, count, index]);

  // Copy wale hisse mein pahunchte hi chupchap asli slide par wapas
  useEffect(() => {
    if (index >= count && index < count * 2) return;
    const timer = setTimeout(() => {
      setAnimate(false);
      setIndex(count + (((index % count) + count) % count));
    }, 550); // CSS transition (0.5s) se thoda zyada
    return () => clearTimeout(timer);
  }, [index, count]);

  // Mobile swipe / mouse drag
  const onPointerDown = (e) => (startX.current = e.clientX);
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const diff = e.clientX - startX.current;
    startX.current = null;
    if (diff < -50) next();
    if (diff > 50) prev();
  };

  return {
    index, animate, next, prev, goTo,
    active: index % count,
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    swipe: { onPointerDown, onPointerUp },
  };
}




/* Jis logo par hover/focus ho, wahi store bade card mein dikhta hai */
export function useFeaturedStore(defaultStore) {
  const [featured, setFeatured] = useState(defaultStore);
  return {
    featured,
    preview: (store) => setFeatured(store),
    reset: () => setFeatured(defaultStore),
  };
}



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





/* US / EU tab + arrows se scroll ka logic */
export function useProductSlider(defaultRegion) {
  const [region, setRegion] = useState(defaultRegion);
  const [edges, setEdges] = useState({ start: true, end: true });
  const trackRef = useRef(null);

  const updateEdges = () => {
    const el = trackRef.current;
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  };

  // tab badalne par shuru se dikhao
  useEffect(() => {
    trackRef.current.scrollTo({ left: 0 });
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [region]);

  const scroll = (direction) => {
    const el = trackRef.current;
    const step = el.firstElementChild.offsetWidth + 25;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return { region, setRegion, edges, trackRef, updateEdges, scroll };
}




/* Element screen par dikhte hi number 0 se "end" tak ginta hai */
export function useCountUp(end, duration = 1500) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); // sirf ek baar chale

        let start;
        const tick = (time) => {
          start ??= time;
          const progress = Math.min((time - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // end mein dheere
          setValue(Math.round(end * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return [ref, value];
}




/* Arrows se scroll + mouse ke peeche chalne wala "VIEW" circle */
export function useCategoryScroll() {
  const trackRef = useRef(null);
  const cursorRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const updateEdges = () => {
    const el = trackRef.current;
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, []);

  const scroll = (direction) => {
    const el = trackRef.current;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const moveCursor = (e) => {
    if (e.pointerType !== "mouse") return;
    const cursor = cursorRef.current;
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    cursor.classList.toggle("is-visible", !!e.target.closest("[data-view]"));
  };
  const hideCursor = () => cursorRef.current.classList.remove("is-visible");

  return { trackRef, cursorRef, edges, updateEdges, scroll, moveCursor, hideCursor };
}