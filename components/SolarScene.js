"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function SolarScene() {
  const ref = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current,
      r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(r.domElement);
    const scene = new THREE.Scene(),
      cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    cam.position.set(0, 4.5, 11);
    cam.lookAt(0, 1, 0);
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(0.8, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xffb020 }),
    );
    const light = new THREE.DirectionalLight(0xffd58a, 3);
    scene.add(sun, light, new THREE.AmbientLight(0x6688bb, 1.2));
    const geo = new THREE.BoxGeometry(1.5, 0.07, 1),
      edge = new THREE.EdgesGeometry(geo);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x2a6fbd,
      metalness: 0.6,
      roughness: 0.3,
    });
    const line = new THREE.LineBasicMaterial({ color: 0x9cc7ee });
    const panels = [];
    for (let x = -3; x <= 3; x++)
      for (let z = 0; z < 4; z++) {
        const p = new THREE.Mesh(geo, mat);
        p.add(new THREE.LineSegments(edge, line));
        p.position.set(x * 1.8, 0, z * 1.5 - 1.5);
        scene.add(p);
        panels.push(p);
      }
    const s = { t: 0.15 };
    const draw = () => {
      const a = Math.PI * (1 - s.t),
        x = Math.cos(a) * 6,
        y = Math.sin(a) * 3 + 0.8;
      sun.position.set(x, y, -4);
      light.position.set(x, y + 2, 2);
      panels.forEach((p) =>
        p.rotation.set(0.35, 0, -Math.atan2(x, y + 4) * 0.6),
      );
      r.render(scene, cam);
    };
    const resize = () => {
      const w = el.clientWidth,
        h = el.clientHeight;
      r.setSize(w, h, false);
      r.domElement.style.width = r.domElement.style.height = "100%";
      cam.aspect = w / h;
      cam.fov = Math.max(
        45,
        THREE.MathUtils.radToDeg(2 * Math.atan(8 / (12 * cam.aspect))),
      );
      cam.updateProjectionMatrix();
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const ctx = gsap.context(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.to(s, {
        t: 0.85,
        ease: "none",
        onUpdate: draw,
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
    return () => {
      ctx.revert();
      ro.disconnect();
      geo.dispose();
      edge.dispose();
      mat.dispose();
      line.dispose();
      r.dispose();
      r.domElement.remove();
    };
  }, []);
  return <div ref={ref} className="scene" aria-hidden="true" />;
}
