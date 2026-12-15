"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      localStorage.getItem("motion") === "reduced";

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0b0c, 0.55);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Core wireframe sphere
    const icoGeo = new THREE.IcosahedronGeometry(1.35, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xff5500,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wire = new THREE.Mesh(icoGeo, wireMat);
    group.add(wire);

    // Outer shell
    const outerGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xf5f5f7,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    group.add(outer);

    // Points on inner sphere
    const ptsGeo = new THREE.IcosahedronGeometry(1.36, 3);
    const posAttr = ptsGeo.getAttribute("position");
    const positions = new Float32Array(posAttr.count * 3);
    for (let i = 0; i < posAttr.count; i++) {
      positions[i * 3] = posAttr.getX(i);
      positions[i * 3 + 1] = posAttr.getY(i);
      positions[i * 3 + 2] = posAttr.getZ(i);
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0xf5f5f7,
      size: 0.012,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    // Accent ring
    const ringGeo = new THREE.TorusGeometry(1.95, 0.005, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff5500, transparent: true, opacity: 0.35 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.2;
    ring.rotation.y = 0.25;
    group.add(ring);

    // Secondary ring
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.003, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xf5f5f7, transparent: true, opacity: 0.08 })
    );
    ring2.rotation.x = Math.PI / 1.8;
    ring2.rotation.y = -0.4;
    group.add(ring2);

    // Floating particles field
    const fieldCount = 220;
    const fieldPos = new Float32Array(fieldCount * 3);
    for (let i = 0; i < fieldCount; i++) {
      const r = 2.2 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      fieldPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      fieldPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      fieldPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute("position", new THREE.BufferAttribute(fieldPos, 3));
    const field = new THREE.Points(
      fieldGeo,
      new THREE.PointsMaterial({ color: 0x8e8e93, size: 0.01, transparent: true, opacity: 0.45 })
    );
    group.add(field);

    // Lights (subtle, for depth feeling via fog)
    const ambient = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambient);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      targetX = (x - 0.5) * 0.8;
      targetY = (y - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onPointerMove);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouseX += (targetX - mouseX) * 0.03;
      mouseY += (targetY - mouseY) * 0.03;

      if (!reduce) {
        group.rotation.y = t * 0.12 + mouseX;
        group.rotation.x = Math.sin(t * 0.08) * 0.08 + mouseY;
        wire.rotation.y = t * 0.05;
        wire.rotation.z = t * 0.02;
        outer.rotation.y = -t * 0.04;
        outer.rotation.x = t * 0.015;
        ring.rotation.z = t * 0.06;
        ring2.rotation.z = -t * 0.04;
        points.rotation.y = t * 0.05;
        // gentle pulse
        const s = 1 + Math.sin(t * 0.8) * 0.012;
        wire.scale.setScalar(s);
        points.scale.setScalar(s);
      }

      renderer.render(scene, camera);
    };

    if (reduce) {
      group.rotation.x = 0.2;
      group.rotation.y = 0.4;
      renderer.render(scene, camera);
    } else {
      animate();
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else if (!reduce) {
        cancelAnimationFrame(raf);
        clock.getDelta(); // reset delta
        animate();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      renderer.dispose();
      icoGeo.dispose();
      outerGeo.dispose();
      ptsGeo.dispose();
      pointsGeo.dispose();
      fieldGeo.dispose();
      ringGeo.dispose();
      ring2.geometry.dispose();
      wireMat.dispose();
      outerMat.dispose();
      pointsMat.dispose();
      ringMat.dispose();
      (ring2.material as THREE.Material).dispose();
      (field.material as THREE.Material).dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}
