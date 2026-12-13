"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,244,200,1)");
  g.addColorStop(0.25, "rgba(255,184,40,.75)");
  g.addColorStop(1, "rgba(255,130,20,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export default function SolarScene() {
  const ref = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const sunlight = new THREE.DirectionalLight(0xffd58a, 3.5);
    scene.add(sunlight, new THREE.AmbientLight(0x88aaff, 1.4));

    const glow = glowTexture();
    const glowMaterial = new THREE.SpriteMaterial({
      map: glow,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sun = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xffc22e }),
    );
    const halo = new THREE.Sprite(glowMaterial);
    const rays = new THREE.Group();
    const rayGeometry = new THREE.BoxGeometry(0.07, 0.5, 0.02);
    for (let i = 0; i < 12; i++) {
      const ray = new THREE.Mesh(rayGeometry, core.material);
      const angle = (i / 12) * Math.PI * 2;
      ray.position.set(Math.cos(angle) * 1.3, Math.sin(angle) * 1.3, 0);
      ray.rotation.z = angle - Math.PI / 2;
      rays.add(ray);
    }
    sun.add(halo, core, rays);
    scene.add(sun);

    const panelGeometry = new THREE.BoxGeometry(1.65, 0.08, 1.15);
    const edgeGeometry = new THREE.EdgesGeometry(panelGeometry);
    const panelMaterial = new THREE.MeshStandardMaterial({
      color: 0x2f7fe0,
      metalness: 0.55,
      roughness: 0.25,
    });
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xbfe4ff });
    const panels = [];
    for (let x = -2; x <= 2; x++)
      for (let z = 0; z < 4; z++) {
        const panel = new THREE.Mesh(panelGeometry, panelMaterial);
        panel.add(new THREE.LineSegments(edgeGeometry, lineMaterial));
        panel.position.set(x * 1.95, 0, z * 1.6 - 2);
        scene.add(panel);
        panels.push(panel);
      }

    const count = 110;
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i++)
      points.set(
        [(Math.random() - 0.5) * 11, Math.random() * 5, Math.random() * 6 - 2],
        i * 3,
      );
    const sparkGeometry = new THREE.BufferGeometry();
    sparkGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(points, 3),
    );
    const sparkMaterial = new THREE.PointsMaterial({
      map: glow,
      size: 0.28,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(sparkGeometry, sparkMaterial));

    const state = { t: 0.2 };
    const pointer = { x: 0, y: 0 };
    const draw = (time = 0) => {
      const angle = Math.PI * (1 - state.t);
      const x = Math.cos(angle) * 4.5;
      const y = Math.sin(angle) * 2.6 + 1.6;
      sun.position.set(x, y, -3);
      sunlight.position.set(x, y + 2, 3);
      halo.scale.setScalar(5 + Math.sin(time * 2) * 0.35);
      rays.rotation.z = time * 0.25;
      panels.forEach((panel) => {
        panel.rotation.set(0.45, 0, -Math.atan2(x, y + 4) * 0.6);
        panel.position.y =
          Math.sin(time * 1.6 + panel.position.x + panel.position.z) * 0.09;
      });
      camera.position.x += (pointer.x * 2 - camera.position.x) * 0.05;
      camera.position.y += (5 - pointer.y - camera.position.y) * 0.05;
      camera.lookAt(0, 1, 0);
      renderer.render(scene, camera);
    };
    const animate = (time) => {
      for (let i = 1; i < count * 3; i += 3)
        points[i] = (points[i] + 0.012) % 5;
      sparkGeometry.attributes.position.needsUpdate = true;
      draw(time / 1000);
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = Math.max(
        44,
        THREE.MathUtils.radToDeg(2 * Math.atan(5.6 / (11 * camera.aspect))),
      );
      camera.updateProjectionMatrix();
      draw();
    };
    camera.position.set(0, 5, 11);
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    const move = (e) => {
      pointer.x = e.clientX / innerWidth - 0.5;
      pointer.y = e.clientY / innerHeight - 0.5;
    };
    const context = gsap.context(() => {
      if (calm) return;
      addEventListener("pointermove", move);
      renderer.setAnimationLoop(animate);
      panels.forEach((panel, i) =>
        gsap.from(panel.scale, {
          x: 0,
          y: 0,
          z: 0,
          delay: i * 0.05,
          duration: 0.8,
          ease: "back.out(1.7)",
        }),
      );
      gsap.to(state, {
        t: 0.85,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => {
      context.revert();
      observer.disconnect();
      removeEventListener("pointermove", move);
      renderer.setAnimationLoop(null);
      scene.traverse((o) => o.geometry?.dispose());
      [
        glow,
        glowMaterial,
        core.material,
        panelMaterial,
        lineMaterial,
        sparkMaterial,
        renderer,
      ].forEach((item) => item.dispose());
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={ref} className="scene" aria-hidden="true" />;
}
