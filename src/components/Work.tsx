"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Work.module.scss";
import { site } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export default function Work() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      localStorage.getItem("motion") === "reduced";
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.header} > *`, {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 75%" },
      });
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.card}`);
      cards.forEach((card) => {
        gsap.from(card, {
          y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 82%" },
        });
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} id="work" ref={sectionRef} aria-labelledby="work-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className="section-label">Selected Work</p>
          <div className={styles.headingRow}>
            <h2 id="work-heading" className="section-heading">
              Projects built<br /><span className={styles.muted}>to work under pressure.</span>
            </h2>
            <p className={styles.count}>
              <span className={styles.countNum}>0{site.projects.length}</span>
              <span className={styles.countLabel}>Featured builds</span>
            </p>
          </div>
        </div>

        <div className={styles.list}>
          {site.projects.map((p, i) => (
            <article className={styles.card} key={p.title}>
              <div className={styles.indexCol}>
                <span className={styles.index}>0{i + 1}</span>
              </div>
              <div className={styles.content}>
                <div className={styles.topRow}>
                  <p className={styles.category}>{p.category}</p>
                  <a
                    className={styles.link}
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${p.title} on GitHub (opens in new tab)`}
                  >
                    <span>View Project</span>
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                  </a>
                </div>
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.summary}>{p.summary}</p>
                <ul className={styles.stack} aria-label="Tech stack">
                  {p.stack.map((t) => (
                    <li key={t} className={styles.tag}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
