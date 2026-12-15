"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollBridge() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
    };
  }, [lenis]);
  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stored = localStorage.getItem("motion");
    const isReduced = stored === "reduced" || (stored !== "full" && mq.matches);
    setReduced(isReduced);
    document.documentElement.classList.toggle("reduce-motion", isReduced);

    const onChange = () => {
      const s = localStorage.getItem("motion");
      const val = s === "reduced" || (s !== "full" && mq.matches);
      setReduced(val);
      document.documentElement.classList.toggle("reduce-motion", val);
    };
    mq.addEventListener("change", onChange);
    window.addEventListener("motion-preference", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("motion-preference", onChange);
    };
  }, []);

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      <ScrollBridge />
      {children}
    </ReactLenis>
  );
}
