"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import styles from "./CapabilityMatrix.module.scss";
import { site } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

const MODES = [
  { color: 0xff5500, speed: 0.18, spread: 1.0, tightness: 0.8 },  // security - tight, orange
  { color: 0xf5f5f7, speed: 0.12, spread: 1.4, tightness: 0.5 },  // systems - wider, white
  { color: 0xff8844, speed: 0.22, spread: 1.1, tightness: 0.65 }, // network - energetic
];

export default function CapabilityMatrix() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<number>(0);
  const activeRef = useRef(0);

  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      localStorage.getItem("motion") === "reduced";
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.headerRow} > *`, {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 75%" },
      });
      gsap.from(`.${styles.row}`, {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: `.${styles.list}`, start: "top 78%" },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  // Three.js background
  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      localStorage.getItem("motion") === "reduced";

    const w = container.clientWidth;
    const h = container.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const count = 900;
    const base = new Float32Array(count * 3);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = 1.2 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      base[i3] = r * Math.sin(phi) * Math.cos(theta);
      base[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      base[i3 + 2] = r * Math.cos(phi);
      pos[i3] = base[i3];
      pos[i3 + 1] = base[i3 + 1];
      pos[i3 + 2] = base[i3 + 2];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xff5500,
      size: 0.018,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // lines (subtle)
    const lineGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.8, 1));
    const lineMat = new THREE.LineBasicMaterial({ color: 0xff5500, transparent: true, opacity: 0.07 });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    let raf = 0;
    const clock = new THREE.Clock();
    const targetColor = new THREE.Color(0xff5500);

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const mode = MODES[activeRef.current] || MODES[0];
      targetColor.setHex(mode.color);
      mat.color.lerp(targetColor, 0.04);
      lineMat.color.lerp(targetColor, 0.04);

      const p = geo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const bx = base[i3];
        const by = base[i3 + 1];
        const bz = base[i3 + 2];
        const wave = Math.sin(t * mode.speed * 4 + bx * 1.5 + by) * 0.12 * mode.spread;
        const r = mode.tightness + wave;
        p.array[i3] = bx * r + Math.sin(t * 0.2 + i * 0.01) * 0.05 * mode.spread;
        p.array[i3 + 1] = by * r + Math.cos(t * 0.18 + i * 0.01) * 0.05 * mode.spread;
        p.array[i3 + 2] = bz * r;
      }
      p.needsUpdate = true;

      points.rotation.y = t * 0.06;
      points.rotation.x = Math.sin(t * 0.1) * 0.1;
      lines.rotation.y = -t * 0.04;
      lines.rotation.x = 0.2 + Math.cos(t * 0.08) * 0.05;
      const s = 1 + (mode.spread - 1) * 0.15;
      lines.scale.setScalar(s);

      renderer.render(scene, camera);
    };

    if (!reduce) animate();
    else {
      renderer.render(scene, camera);
    }

    const onResize = () => {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      geo.dispose();
      mat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <section className={styles.section} id="capabilities" ref={sectionRef} aria-labelledby="cap-heading">
      <div className={styles.bg} ref={canvasRef} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <p className="section-label">What I Do</p>
          <h2 id="cap-heading" className={styles.heading}>
            Built at the edge of <span className={styles.accent}>security</span> &amp; software.
          </h2>
          <p className={styles.lead}>
            Three disciplines, one mindset: understand the system deeply enough to build it right—and test it hard.
          </p>
        </div>

        <div className={styles.list}>
          {site.capabilities.map((c, i) => (
            <button
              key={c.num}
              className={`${styles.row} ${active === i ? styles.rowActive : ""}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              aria-label={`${c.title}: ${c.description}`}
            >
              <span className={styles.num}>{c.num}</span>
              <span className={styles.title}>{c.title}</span>
              <span className={styles.desc}>{c.description}</span>
              <span className={styles.arrow} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.2"/></svg>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
