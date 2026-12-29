import { useEffect, useRef, useState } from "react";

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