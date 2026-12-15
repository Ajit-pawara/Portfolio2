"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import styles from "./Hero.module.scss";
import { site } from "@/data/site";

export default function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      localStorage.getItem("motion") === "reduced";
    if (reduce || !root.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.75 });
      tl.from(`.${styles.eyebrow}`, { y: 24, opacity: 0, duration: 0.7 })
        .from(`.${styles.line}`, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.12 }, "-=0.35")
        .from(`.${styles.pillars} span`, { y: 16, opacity: 0, duration: 0.5, stagger: 0.06 }, "-=0.55")
        .from(`.${styles.positioning}`, { y: 20, opacity: 0, duration: 0.7 }, "-=0.4")
        .from(`.${styles.actions} a`, { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.45")
        .from(`.${styles.metric}`, { y: 24, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.4")
        .from(`.${styles.visual}`, { opacity: 0, scale: 0.96, duration: 1.1 }, "-=1.0")
        .from(`.${styles.scrollHint}`, { opacity: 0, duration: 0.6 }, "-=0.4");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} id="top" ref={root} aria-label="Introduction">
      <div className={styles.gridBg} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>{site.location}</span>
            <span className={styles.eyebrowSep} aria-hidden="true">/</span>
            <span className={styles.eyebrowMuted}>Portfolio 2026</span>
          </p>

          <h1 className={styles.headline}>
            <span className={styles.lineWrap}>
              <span className={styles.line}>
                <span className={styles.nameFirst}>{site.shortName}</span>
              </span>
            </span>
            <span className={styles.lineWrap}>
              <span className={`${styles.line} ${styles.lineOutline}`}>
                Builds<span className={styles.accent}>.</span>
              </span>
            </span>
            <span className={styles.lineWrap}>
              <span className={`${styles.line} ${styles.lineOutline}`}>
                Breaks<span className={styles.accent}>.</span>
              </span>
            </span>
            <span className={styles.lineWrap}>
              <span className={`${styles.line} ${styles.lineSolid}`}>
                Secures<span className={styles.accent}>.</span>
              </span>
            </span>
          </h1>

          <p className={styles.pillars} aria-label="Roles">
            {site.pillars.map((p, i) => (
              <span key={p} className={styles.pillar}>
                {p}
                {i < site.pillars.length - 1 && <span className={styles.pillarSep} aria-hidden="true">•</span>}
              </span>
            ))}
          </p>

          <p className={styles.positioning}>{site.positioning}</p>

          <div className={styles.actions}>
            <a className={styles.primaryBtn} href="#work" onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({behavior:'smooth'}); }}>
              <span>View Selected Work</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
            </a>
            <a className={styles.secondaryBtn} href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'}); }}>
              Let&apos;s Talk
            </a>
          </div>

          <div className={styles.metrics} aria-label="Key metrics">
            {site.metrics.map((m) => (
              <div className={styles.metric} key={m.label}>
                <div className={styles.metricValue}>{m.value}</div>
                <div className={styles.metricLabel}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualFrame}>
            <div className={styles.visualTag}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
            <div className={styles.portraitWrap}>
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/profile.jpg`}
                alt="Portrait of Robin (Ajit Pawara)"
                fill
                priority
                unoptimized
                sizes="(max-width: 1100px) 90vw, 40vw"
                className={styles.portrait}
              />
              <div className={styles.portraitOverlay} aria-hidden="true" />
              <div className={styles.portraitVignette} aria-hidden="true" />
            </div>
            <div className={styles.visualMeta}>
              <span>CYBERSECURITY / DEV / SYSTEMS</span>
              <span className={styles.visualMetaRight}>KARAD, IN</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
