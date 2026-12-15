"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Header.module.scss";
import { site } from "@/data/site";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#arsenal" },
  { label: "Journey", href: "#journey" },
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//";

function useScramble() {
  const ref = useRef<HTMLSpanElement | null>(null);
  const frame = useRef<number>(0);

  const onEnter = () => {
    const el = ref.current;
    if (!el) return;
    const original = el.dataset.text || el.textContent || "";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let iter = 0;
    cancelAnimationFrame(frame.current);
    const step = () => {
      el.textContent = original
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < iter) return original[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      iter += 0.5;
      if (iter <= original.length) {
        frame.current = requestAnimationFrame(step);
      } else {
        el.textContent = original;
      }
    };
    frame.current = requestAnimationFrame(step);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.textContent = el.dataset.text || el.textContent || "";
  };

  return { ref, onEnter, onLeave };
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const scramble = useScramble();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth > 820) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label={`${site.name} home`} onClick={go("#top")}>
          <span className={styles.brandMain}>{site.name.toUpperCase()}</span>
          <span className={styles.brandSep}>{'//'}</span>
          <span className={styles.brandYear}>2026</span>
        </a>

        <button
          className={styles.menuBtn}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Primary">
          <ul className={styles.links}>
            {nav.map((n) => (
              <li key={n.href}>
                <a className={styles.link} href={n.href} onClick={go(n.href)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className={styles.cta}
            href="#contact"
            onClick={go("#contact")}
            onMouseEnter={scramble.onEnter}
            onMouseLeave={scramble.onLeave}
            onFocus={scramble.onEnter}
            onBlur={scramble.onLeave}
          >
            <span className={styles.dot} aria-hidden="true" />
            <span ref={scramble.ref} data-text="LET'S TALK">LET&apos;S TALK</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
