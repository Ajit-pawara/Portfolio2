"use client";

import { useEffect, useState } from "react";
import styles from "./Footer.module.scss";
import { site } from "@/data/site";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [motionReduced, setMotionReduced] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("motion");
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotionReduced(stored === "reduced" || (stored !== "full" && mq.matches));
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = site.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const toggleMotion = () => {
    const next = !motionReduced;
    setMotionReduced(next);
    localStorage.setItem("motion", next ? "reduced" : "full");
    document.documentElement.classList.toggle("reduce-motion", next);
    window.dispatchEvent(new Event("motion-preference"));
  };

  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contact" aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <div className={styles.top}>
          <p className="section-label">Contact</p>
          <h2 id="contact-heading" className={styles.heading}>
            Have a system to build
            <br />
            <span className={styles.muted}>or secure?</span>{" "}
            <span className={styles.accent}>Let&apos;s connect.</span>
          </h2>
          <p className={styles.sub}>
            Open to internships, security projects, and engineering collaborations. If the problem is
            interesting and the bar is high, I&apos;m in.
          </p>

          <div className={styles.actions}>
            <a className={styles.emailBtn} href={`mailto:${site.email}`}>
              <span className={styles.emailLabel}>Email</span>
              <span className={styles.emailValue}>{site.email}</span>
            </a>
            <button className={styles.copyBtn} onClick={copyEmail} aria-live="polite">
              <span className={styles.copyIcon} aria-hidden="true">
                {copied ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="1.4"/></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M7 15H6.5A1.5 1.5 0 0 1 5 13.5v-7A1.5 1.5 0 0 1 6.5 5h7A1.5 1.5 0 0 1 15 6.5V7" stroke="currentColor" strokeWidth="1.4"/></svg>
                )}
              </span>
              <span>{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.socials}>
            <a className={styles.socialLink} href={site.socials.github} target="_blank" rel="noopener noreferrer">
              <span className={styles.socialName}>GitHub</span>
              <span className={styles.socialArrow} aria-hidden="true">↗</span>
            </a>
            <a className={styles.socialLink} href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <span className={styles.socialName}>LinkedIn</span>
              <span className={styles.socialArrow} aria-hidden="true">↗</span>
            </a>
            <a className={styles.socialLink} href={site.socials.instagram} target="_blank" rel="noopener noreferrer">
              <span className={styles.socialName}>Instagram</span>
              <span className={styles.socialArrow} aria-hidden="true">↗</span>
            </a>
          </div>

          <div className={styles.meta}>
            <button className={styles.motionToggle} onClick={toggleMotion} aria-pressed={motionReduced}>
              <span className={styles.toggleTrack} aria-hidden="true">
                <span className={`${styles.toggleThumb} ${motionReduced ? styles.toggleThumbOn : ""}`} />
              </span>
              <span>Reduce motion</span>
            </button>
            <p className={styles.copy}>
              <span className={styles.copyMark}>{site.shortName.toUpperCase()}</span>
              <span className={styles.copySep}>{"//"}</span>
              <span>© {year}</span>
            </p>
            <p className={styles.note}>Built with Next.js, GSAP &amp; Three.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
