"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ArsenalTimeline.module.scss";
import { site } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export default function ArsenalTimeline() {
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
      gsap.from(`.${styles.chapter}`, {
        y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: `.${styles.timeline}`, start: "top 80%" },
      });
      gsap.from(`.${styles.group}`, {
        y: 24, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: `.${styles.arsenal}`, start: "top 80%" },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} id="arsenal" ref={sectionRef} aria-labelledby="arsenal-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className="section-label">Stack &amp; Journey</p>
          <h2 id="arsenal-heading" className="section-heading">
            The tools.<br /><span className={styles.muted}>The trajectory.</span>
          </h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.timelineCol} id="journey">
            <div className={styles.colHead}>
              <span className={styles.colNum}>01</span>
              <h3 className={styles.colTitle}>Journey</h3>
            </div>
            <div className={styles.timeline}>
              {site.journey.map((j, i) => (
                <article className={styles.chapter} key={j.chapter}>
                  <div className={styles.chapterMarker}>
                    <span className={styles.chapterDot} aria-hidden="true" />
                    {i < site.journey.length - 1 && <span className={styles.chapterLine} aria-hidden="true" />}
                  </div>
                  <div className={styles.chapterBody}>
                    <p className={styles.chapterLabel}>{j.chapter}</p>
                    <h4 className={styles.chapterTitle}>{j.title}</h4>
                    <p className={styles.chapterText}>{j.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.arsenalCol}>
            <div className={styles.colHead}>
              <span className={styles.colNum}>02</span>
              <h3 className={styles.colTitle}>Technical Arsenal</h3>
            </div>
            <div className={styles.arsenal}>
              {Object.entries(site.arsenal).map(([group, items]) => (
                <div className={styles.group} key={group}>
                  <p className={styles.groupLabel}>{group}</p>
                  <ul className={styles.tags}>
                    {items.map((item) => (
                      <li key={item} className={styles.tag}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
