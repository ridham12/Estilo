"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (reduced || mobile) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.55));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const group = new THREE.Group();
    scene.add(group);

    const matte = new THREE.MeshStandardMaterial({
      color: 0x141310,
      roughness: 0.82,
      metalness: 0.16
    });
    const orange = new THREE.LineBasicMaterial({ color: 0xc9652b, transparent: true, opacity: 0.72 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x313532, roughness: 0.75, metalness: 0.24 });

    const panelGeometry = new THREE.BoxGeometry(1.65, 2.34, 0.045);
    const positions = [
      [-2.2, 0.55, -0.55, -0.18],
      [-0.65, -0.1, 0.2, 0.08],
      [1.1, 0.42, -0.2, 0.18],
      [2.58, -0.36, -0.72, -0.12],
      [0.15, 1.65, -1.15, 0.28]
    ];

    positions.forEach(([x, y, z, r], index) => {
      const mesh = new THREE.Mesh(panelGeometry, index % 2 ? steel : matte);
      mesh.position.set(x, y, z);
      mesh.rotation.set(0.2 * Math.sin(index), r, r / 1.8);
      group.add(mesh);

      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(panelGeometry), orange);
      edge.position.copy(mesh.position);
      edge.rotation.copy(mesh.rotation);
      group.add(edge);
    });

    const railGeometry = new THREE.TorusGeometry(2.95, 0.006, 8, 120);
    const rail = new THREE.Mesh(railGeometry, new THREE.MeshBasicMaterial({ color: 0xc9652b, transparent: true, opacity: 0.42 }));
    rail.rotation.set(1.12, 0.15, -0.34);
    group.add(rail);

    const ambient = new THREE.AmbientLight(0xffffff, 0.82);
    const key = new THREE.DirectionalLight(0xc9652b, 1.8);
    key.position.set(4, 4, 6);
    const fill = new THREE.DirectionalLight(0x96a3a9, 0.85);
    fill.position.set(-5, -2, 3);
    scene.add(ambient, key, fill);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const resize = () => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth || window.innerWidth;
      const height = parent?.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 0.55;
      target.y = (event.clientY / window.innerHeight - 0.5) * 0.35;
    };

    let frame = 0;
    let raf = 0;
    const tick = () => {
      frame += 0.008;
      pointer.x += (target.x - pointer.x) * 0.055;
      pointer.y += (target.y - pointer.y) * 0.055;
      group.rotation.y = pointer.x + Math.sin(frame) * 0.045;
      group.rotation.x = -pointer.y + Math.cos(frame * 0.7) * 0.035;
      rail.rotation.z += 0.0012;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      panelGeometry.dispose();
      railGeometry.dispose();
      matte.dispose();
      steel.dispose();
      orange.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 hidden h-full w-full md:block" aria-hidden="true" />;
}
