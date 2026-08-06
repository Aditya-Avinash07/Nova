import { useEffect } from "react";

const REVEAL_LINE = 0.88; // fraction of viewport height treated as "seen"

/**
 * Adds `.is-in` to every [data-reveal] element once it scrolls into view.
 *
 * IntersectionObserver drives the normal case. A rAF-throttled scroll sweep
 * backs it up: IO callbacks are same-priority tasks that get starved when the
 * main thread is busy (two WebGL canvases will do it), and a fast scroll past a
 * section could otherwise leave it blank until the user scrolled back. The
 * sweep reveals anything that has passed the fold line regardless. Both paths
 * unobserve/discard as they go, and all listeners drop once nothing is left.
 */
export function useReveal() {
  useEffect(() => {
    const pending = new Set(document.querySelectorAll("[data-reveal]:not(.is-in)"));
    if (!pending.size) return;

    const reveal = (el) => {
      el.classList.add("is-in");
      pending.delete(el);
      io?.unobserve(el);
      if (!pending.size) teardown();
    };

    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
      );
      pending.forEach((el) => io.observe(el));
    }

    let frame = 0;
    const sweep = () => {
      frame = 0;
      const line = window.innerHeight * REVEAL_LINE;
      for (const el of [...pending]) {
        if (el.getBoundingClientRect().top < line) reveal(el);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sweep);
    };

    function teardown() {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    sweep(); // anything already above the fold on load

    return teardown;
  }, []);
}

/** Counts an element from 0 to `value` when it first enters the viewport. */
export function useCountUp(ref, value, duration = 1600) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = value.toLocaleString();
      return;
    }

    let raf = 0;
    let done = false;

    const start = () => {
      if (done) return;
      done = true;
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min((now - t0) / duration, 1);
        // easeOutExpo — quick off the line, long settle
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        el.textContent = Math.round(eased * value).toLocaleString();
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    // Same belt-and-braces pairing as useReveal: observer plus a scroll sweep,
    // so a starved callback can't leave the number frozen at zero.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          start();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);

    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * REVEAL_LINE) {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
        start();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref, value, duration]);
}
