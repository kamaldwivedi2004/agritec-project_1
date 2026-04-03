import { useState, useEffect, useRef } from 'react';

/* ── useScrollReveal ─────────────────────────────────────────
   Adds the `.in` class to elements with .reveal / .reveal-left /
   .reveal-right / .reveal-scale once they enter the viewport.
──────────────────────────────────────────────────────────── */
export function useScrollReveal() {
  useEffect(() => {
    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
    const els = document.querySelectorAll(selectors);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });          // re-run whenever component tree changes (safe; IO is cheap)
}

/* ── useCounter ──────────────────────────────────────────────
   Counts up to `target` once the ref element enters the viewport.
──────────────────────────────────────────────────────────── */
export function useCounter(target, duration = 1800) {
  const [value, setValue] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
          let start = 0;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setValue(target); clearInterval(timer); }
            else setValue(Math.floor(start));
          }, 16);
        }
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, duration, triggered]);

  return [value, ref];
}

/* ── useProgressReveal ───────────────────────────────────────
   Returns true once a ref element enters the viewport, used to
   trigger CSS progress-bar transitions.
──────────────────────────────────────────────────────────── */
export function useProgressReveal() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [visible, ref];
}

/* ── useNavScroll ────────────────────────────────────────────
   Returns true once the user has scrolled past `threshold` px.
──────────────────────────────────────────────────────────── */
export function useNavScroll(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);

  return scrolled;
}
