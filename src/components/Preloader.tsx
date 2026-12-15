"use client";

import { useEffect, useState } from "react";
import styles from "./Preloader.module.scss";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      localStorage.getItem("motion") === "reduced";
    const duration = reduce ? 100 : 700;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), reduce ? 0 : 120);
        setTimeout(() => setHidden(true), reduce ? 0 : 720);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (hidden) return null;

  return (
    <div className={`${styles.preloader} ${done ? styles.done : ""}`} aria-hidden="true">
      <div className={styles.inner}>
        <div className={styles.top}>
          <span className={styles.mark}>ROBIN</span>
          <span className={styles.markMuted}>{'// PORTFOLIO'}</span>
        </div>
        <div className={styles.counter}>
          <span className={styles.num}>{String(count).padStart(2, "0")}</span>
          <span className={styles.percent}>%</span>
        </div>
        <div className={styles.bar}>
          <div className={styles.fill} style={{ width: `${count}%` }} />
        </div>
      </div>
    </div>
  );
}
