"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface BackgroundEffectsProps {
  showParticles?: boolean;
}

export default function BackgroundEffects({ showParticles = true }: BackgroundEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (!showParticles) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }


    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 200) {
          const force = (200 - distance) / 200;
          particle.vx += (dx / distance) * force * 0.1;
          particle.vy += (dy / distance) * force * 0.1;
        }

        particle.vx *= 0.98;
        particle.vy *= 0.98;

        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        const isDark = document.documentElement.classList.contains("dark");
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.radius * 3
        );
        
        // Pattern celeste → blu scuro → nero per dark mode
        if (isDark) {
          // Dark mode: dal celeste chiaro al blu scuro/nero
          gradient.addColorStop(0, "rgba(135, 206, 250, 0.5)"); // celeste luminoso
          gradient.addColorStop(0.5, "rgba(25, 55, 109, 0.4)"); // blu scuro
          gradient.addColorStop(1, "rgba(0, 0, 0, 0)"); // nero trasparente
        } else {
          // Light mode: toni più delicati
          gradient.addColorStop(0, "rgba(135, 206, 250, 0.3)"); // celeste
          gradient.addColorStop(0.5, "rgba(70, 130, 180, 0.2)"); // steel blue
          gradient.addColorStop(1, "rgba(25, 55, 109, 0)"); // blu scuro trasparente
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
    />
  );
}