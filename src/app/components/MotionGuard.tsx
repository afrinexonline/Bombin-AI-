"use client";

/*
 * Step 5E (speed): pauses CSS animations nobody can see.
 * - Every <section>, <footer> and [data-motion-zone] gets "motion-off" while it is off screen,
 *   which pauses all animations inside it (see globals.css). They resume when scrolled back.
 * - The whole page pauses while the browser tab is in the background ("tab-hidden").
 * Pop-ups are drawn outside these sections, so they are never paused.
 */
import { useEffect } from "react";

export default function MotionGuard() {
  useEffect(() => {
    const html = document.documentElement;
    const onVis = () => html.classList.toggle("tab-hidden", document.visibilityState === "hidden");
    onVis();
    document.addEventListener("visibilitychange", onVis);

    if (typeof IntersectionObserver === "undefined") {
      return () => document.removeEventListener("visibilitychange", onVis);
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("motion-off", !e.isIntersecting)),
      { rootMargin: "150px 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("section, footer, [data-motion-zone]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    // New pages and lazy sections: look again, at most once per frame.
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; scan(); });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
