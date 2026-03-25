'use client';

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

type ScannerTextStreamProps = {
  textItems?: string[];
  speed?: number;
};

const ASCII_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*(){}[]";

const generateCode = (length: number): string => {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
  }
  return result;
};

const ScannerTextStream = ({
  textItems = ["Elevn", "AI Solutions", "Innovation", "Transform"],
  speed = 100,
}: ScannerTextStreamProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const isScanningRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const scannerCanvasRef = useRef<HTMLCanvasElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  const textItemsState = useRef({
    positions: textItems.map(() => 0),
    velocities: textItems.map(() => speed),
    lastTime: 0,
  });

  const initialized = useRef(false);
  const glitchIntervals = useRef<(NodeJS.Timeout | undefined)[]>([]);

  useEffect(() => {
    const particleCanvas = particleCanvasRef.current;
    const scannerCanvas = scannerCanvasRef.current;
    if (!particleCanvas || !scannerCanvas) return;

    if (!initialized.current) {
      textItemsState.current.positions = textItems.map((_, i) => window.innerWidth + i * 400);
      textItemsState.current.lastTime = performance.now();
      initialized.current = true;
    }

    let animationFrameId: number;
    const scannerX = window.innerWidth / 2;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-window.innerWidth / 2, window.innerWidth / 2, 125, -125, 1, 1000);
    camera.position.z = 100;
    const renderer = new THREE.WebGLRenderer({ canvas: particleCanvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, 250);
    renderer.setClearColor(0x000000, 0);

    const particleCount = 400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);

    const texCanvas = document.createElement("canvas");
    texCanvas.width = 100;
    texCanvas.height = 100;
    const texCtx = texCanvas.getContext("2d")!;
    const half = 50;
    const gradient = texCtx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0.025, "#fff");
    gradient.addColorStop(0.1, `hsl(217, 61%, 33%)`);
    gradient.addColorStop(0.25, `hsl(217, 64%, 6%)`);
    gradient.addColorStop(1, "transparent");
    texCtx.fillStyle = gradient;
    texCtx.arc(half, half, half, 0, Math.PI * 2);
    texCtx.fill();

    const texture = new THREE.CanvasTexture(texCanvas);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * window.innerWidth * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 250;
      velocities[i] = Math.random() * 60 + 30;
      alphas[i] = (Math.random() * 8 + 2) / 10;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: { pointTexture: { value: texture } },
      vertexShader: `attribute float alpha; varying float vAlpha; void main() { vAlpha = alpha; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_PointSize = 15.0; gl_Position = projectionMatrix * mvPosition; }`,
      fragmentShader: `uniform sampler2D pointTexture; varying float vAlpha; void main() { gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha) * texture2D(pointTexture, gl_PointCoord); }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const ctx = scannerCanvas.getContext('2d')!;
    scannerCanvas.width = window.innerWidth;
    scannerCanvas.height = 300;

    interface ScannerParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      life: number;
      decay: number;
    }
    
    const scannerParticles: ScannerParticle[] = [];
    const baseMaxParticles = 800;
    let currentMaxParticles = baseMaxParticles;
    const scanTargetMaxParticles = 2500;

    const createScannerParticle = () => ({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 3,
      y: Math.random() * 300,
      vx: Math.random() * 0.8 + 0.2,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 0.6 + 0.4,
      alpha: Math.random() * 0.4 + 0.6,
      life: 1.0,
      decay: Math.random() * 0.02 + 0.005,
    });

    for (let i = 0; i < baseMaxParticles; i++) scannerParticles.push(createScannerParticle());

    const startGlitch = (index: number) => {
      if (glitchIntervals.current[index]) return;
      
      glitchIntervals.current[index] = setInterval(() => {
        if (textRefs.current[index]) {
          const length = textItems[index]?.length || 10;
          textRefs.current[index]!.textContent = generateCode(length);
        }
      }, 30);
    };

    const stopGlitch = (index: number) => {
      const interval = glitchIntervals.current[index];
      if (interval) {
        clearInterval(interval);
        glitchIntervals.current[index] = undefined;
      }
      if (textRefs.current[index]) {
        textRefs.current[index]!.textContent = textItems[index];
      }
    };

    const checkScanning = () => {
      let anyInScanner = false;

      textItemsState.current.positions.forEach((pos, index) => {
        const textWidth = (textItems[index]?.length || 10) * 50;
        const textLeft = pos;
        const textRight = pos + textWidth;
        const scannerLeft = 0;
        const scannerRight = scannerX + 4;

        const isInScanner = textRight > scannerLeft && textLeft < scannerRight;

        if (isInScanner) {
          startGlitch(index);
          anyInScanner = true;
        } else {
          stopGlitch(index);
        }
      });

      isScanningRef.current = anyInScanner;
      setIsScanning(anyInScanner);
    };

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - textItemsState.current.lastTime) / 1000;
      textItemsState.current.lastTime = currentTime;

      textItemsState.current.positions = textItemsState.current.positions.map((pos, i) => {
        let newPos = pos - textItemsState.current.velocities[i] * deltaTime;
        if (newPos < -500) {
          newPos = window.innerWidth + 200;
        }
        return newPos;
      });

      textRefs.current.forEach((ref, i) => {
        if (ref) {
          ref.parentElement!.style.transform = `translateX(${textItemsState.current.positions[i]}px)`;
        }
      });

      checkScanning();

      const time = currentTime * 0.001;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += velocities[i] * 0.016;
        if (positions[i * 3] > window.innerWidth / 2 + 100) positions[i * 3] = -window.innerWidth / 2 - 100;
        positions[i * 3 + 1] += Math.sin(time + i * 0.1) * 0.5;
        alphas[i] = Math.max(0.1, Math.min(1, alphas[i] + (Math.random() - 0.5) * 0.05));
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.alpha.needsUpdate = true;
      renderer.render(scene, camera);

      ctx.clearRect(0, 0, window.innerWidth, 300);
      const targetCount = isScanningRef.current ? scanTargetMaxParticles : baseMaxParticles;
      currentMaxParticles += (targetCount - currentMaxParticles) * 0.05;

      while (scannerParticles.length < currentMaxParticles) scannerParticles.push(createScannerParticle());
      while (scannerParticles.length > currentMaxParticles) scannerParticles.pop();

      scannerParticles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0 || p.x > window.innerWidth) Object.assign(p, createScannerParticle());
        ctx.globalAlpha = p.alpha * p.life;
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    const cleanup = () => {
      cancelAnimationFrame(animationFrameId);
      glitchIntervals.current.forEach(interval => {
        if (interval) clearInterval(interval);
      });
    };
    
    return cleanup;
  }, [textItems, speed]);

  return (
    <section className="relative w-full h-[300px] overflow-hidden bg-black">
      <style jsx global>{`
        @keyframes scanPulse {
          0% { opacity: 0.75; transform: scaleY(1); }
          100% { opacity: 1; transform: scaleY(1.03); }
        }
        .animate-scan-pulse {
          animation: scanPulse 1.5s infinite alternate ease-in-out;
        }
      `}</style>

      <canvas ref={particleCanvasRef} className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[250px] z-0 pointer-events-none" />
      <canvas ref={scannerCanvasRef} className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[300px] z-10 pointer-events-none" />

      <div
        className={`
          scanner-line absolute top-1/2 left-0 h-[280px] w-0.5 -translate-y-1/2 
          bg-gradient-to-b from-transparent via-red-500 to-transparent rounded-full
          transition-opacity duration-300 z-20 pointer-events-none animate-scan-pulse
          ${isScanning ? 'opacity-100' : 'opacity-0'}
        `}
        style={{
          boxShadow: '0 0 10px #dc2626, 0 0 20px #dc2626, 0 0 30px #991b1b'
        }}
      />

      <div ref={containerRef} className="absolute w-full h-full flex items-center">
        {textItems.map((text, index) => (
          <div
            key={index}
            className="absolute whitespace-nowrap"
            style={{ left: 0 }}
          >
            <div className="relative px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div
                ref={(el) => { textRefs.current[index] = el; }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white whitespace-nowrap"
                style={{
                  textShadow: '0 0 40px rgba(220, 38, 38, 0.5), 0 0 80px rgba(153, 27, 27, 0.3)'
                }}
              >
                {text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export { ScannerTextStream };
