import { useEffect, useRef, useState } from "react";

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