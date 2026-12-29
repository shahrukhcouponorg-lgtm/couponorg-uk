import { useEffect, useRef, useState } from "react";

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