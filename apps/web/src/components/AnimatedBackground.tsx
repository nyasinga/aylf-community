'use client';

import { useEffect, useRef } from 'react';

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Network nodes
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      pulsePhase: number;
    }

    const nodes: Node[] = [];
    const nodeCount = 60;
    const maxDistance = 180;
    let animationFrameId: number;

    // Create nodes with random properties
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1.5,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Animation loop
    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw nodes
      nodes.forEach((node, i) => {
        // Update position
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off edges with slight random variation
        if (node.x < 0 || node.x > canvas.width) {
          node.vx *= -1;
          node.x = Math.max(0, Math.min(canvas.width, node.x));
        }
        if (node.y < 0 || node.y > canvas.height) {
          node.vy *= -1;
          node.y = Math.max(0, Math.min(canvas.height, node.y));
        }

        // Keep within bounds
        node.x = Math.max(0, Math.min(canvas.width, node.x));
        node.y = Math.max(0, Math.min(canvas.height, node.y));

        // Update pulse phase for breathing effect
        node.pulsePhase += 0.02;

        // Draw connections to nearby nodes
        nodes.slice(i + 1).forEach((otherNode) => {
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.4;
            
            // Create gradient along the line
            const gradient = ctx.createLinearGradient(
              node.x,
              node.y,
              otherNode.x,
              otherNode.y
            );
            gradient.addColorStop(0, `rgba(244, 196, 48, ${opacity * 0.6})`);
            gradient.addColorStop(0.5, `rgba(107, 126, 71, ${opacity * 0.8})`);
            gradient.addColorStop(1, `rgba(244, 196, 48, ${opacity * 0.6})`);

            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Add subtle glow effect
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.strokeStyle = `rgba(244, 196, 48, ${opacity * 0.2})`;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
        });

        // Pulsing glow effect
        const pulseSize = node.radius * (3 + Math.sin(node.pulsePhase) * 1.5);
        const pulseGradient = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          pulseSize
        );
        
        // Golden yellow core
        pulseGradient.addColorStop(0, 'rgba(244, 196, 48, 0.9)');
        pulseGradient.addColorStop(0.3, 'rgba(244, 196, 48, 0.6)');
        pulseGradient.addColorStop(0.6, 'rgba(107, 126, 71, 0.4)');
        pulseGradient.addColorStop(1, 'rgba(107, 126, 71, 0)');

        ctx.beginPath();
        ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
        ctx.fillStyle = pulseGradient;
        ctx.fill();

        // Outer glow ring
        const outerGlow = ctx.createRadialGradient(
          node.x,
          node.y,
          pulseSize * 0.8,
          node.x,
          node.y,
          pulseSize * 1.5
        );
        outerGlow.addColorStop(0, 'rgba(244, 196, 48, 0.3)');
        outerGlow.addColorStop(1, 'rgba(107, 126, 71, 0)');

        ctx.beginPath();
        ctx.arc(node.x, node.y, pulseSize * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = outerGlow;
        ctx.fill();

        // Bright center dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#F4C430';
        ctx.fill();

        // White highlight
        ctx.beginPath();
        ctx.arc(node.x - node.radius * 0.3, node.y - node.radius * 0.3, node.radius * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fill();
      });

      // Add floating particles
      for (let i = 0; i < 20; i++) {
        const x = (time * 0.1 + i * 100) % (canvas.width + 100) - 50;
        const y = Math.sin(time * 0.001 + i) * 50 + canvas.height / 2;
        const size = Math.sin(time * 0.002 + i) * 2 + 3;
        const opacity = Math.sin(time * 0.003 + i) * 0.3 + 0.4;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(107, 126, 71, ${opacity})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 opacity-50"
      style={{ background: 'transparent' }}
    />
  );
}

