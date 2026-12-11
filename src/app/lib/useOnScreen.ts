"use client";

/*
 * True while the element is on (or near) the screen AND the browser tab is visible (Step 5E).
 * Used to pause timers (hero autoplay, chat simulator, flow demos) when nobody can see them,
 * so phones don't spend power and smoothness on hidden work.
 */
import { useEffect, useState, type RefObject } from "react";

export function useOnScreen(ref: RefObject<Element | null>, margin = "120px"): boolean {
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);

  useEffect(() => {
    const on = () => setTabVisible(document.visibilityState === "visible");
    on();
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  return inView && tabVisible;
}
