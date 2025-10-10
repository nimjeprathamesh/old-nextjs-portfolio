"use client"

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";

export const Vortex = ({ children, className = "", containerClassName = "" }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const animationRef = useRef();
  
  // Particle system parameters
  const particleCount = 800;
  const particles = useRef([]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    
    if (!canvas || !container) return;
    
    const ctx = canvas.getContext('2d');
    let time = 0;
    
    // Simplex noise function
    const noise = (x, y, z) => {
      return (Math.sin(x * 0.01 + z) + Math.sin(y * 0.01 + z) + Math.sin((x + y) * 0.01 + z)) / 3;
    };
    
    // Initialize particles
    const initParticles = () => {
      particles.current = [];
      for (let i = 0; i < particleCount; i++) {
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: 0,
          vy: 0,
          life: Math.random() * 200,
          maxLife: 100 + Math.random() * 100,
          hue: 280 + Math.random() * 40, // Purple to pink range
          brightness: 40 + Math.random() * 30,
          size: Math.random() * 3 + 1,
          glowSize: Math.random() * 8 + 4
        });
      }
    };
    
    const resize = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      initParticles();
    };
    
    const animate = () => {
      time += 0.005;
      
      // Create deep space background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height)
      );
      gradient.addColorStop(0, '#0a0015');
      gradient.addColorStop(0.3, '#1a0033');
      gradient.addColorStop(0.6, '#0d001a');
      gradient.addColorStop(1, '#000000');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add subtle nebula-like background texture
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = 'rgba(147, 51, 234, 0.05)'; // Purple tint
      for (let i = 0; i < 20; i++) {
        const x = (Math.sin(time * 0.3 + i) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(time * 0.2 + i) * 0.5 + 0.5) * canvas.height;
        const size = 200 + Math.sin(time + i) * 100;
        
        const nebulaGradient = ctx.createRadialGradient(x, y, 0, x, y, size);
        nebulaGradient.addColorStop(0, 'rgba(147, 51, 234, 0.1)');
        nebulaGradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.05)');
        nebulaGradient.addColorStop(1, 'rgba(147, 51, 234, 0)');
        
        ctx.fillStyle = nebulaGradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      
      // Update and draw particles
      particles.current.forEach((particle, index) => {
        // Vortex motion with noise
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const dx = particle.x - centerX;
        const dy = particle.y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Create vortex effect
        if (distance > 0) {
          const angle = Math.atan2(dy, dx);
          const vortexStrength = 0.0005 * (1 - distance / Math.max(canvas.width, canvas.height));
          
          // Spiral motion
          particle.vx += Math.cos(angle + Math.PI / 2) * vortexStrength * distance;
          particle.vy += Math.sin(angle + Math.PI / 2) * vortexStrength * distance;
          
          // Add inward pull
          particle.vx -= dx * 0.00002;
          particle.vy -= dy * 0.00002;
        }
        
        // Add noise for organic movement
        const noiseValue = noise(particle.x, particle.y, time);
        particle.vx += noiseValue * 0.02;
        particle.vy += Math.sin(noiseValue + time) * 0.02;
        
        // Damping
        particle.vx *= 0.995;
        particle.vy *= 0.995;
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Update life
        particle.life++;
        
        // Calculate alpha based on life
        const lifeRatio = particle.life / particle.maxLife;
        let alpha = 1 - lifeRatio;
        alpha = Math.sin(alpha * Math.PI); // Smooth fade in/out
        
        if (alpha > 0) {
          // Draw glowing particle
          ctx.save();
          
          // Outer glow
          ctx.globalAlpha = alpha * 0.3;
          ctx.shadowBlur = particle.glowSize;
          ctx.shadowColor = `hsl(${particle.hue}, 80%, ${particle.brightness}%)`;
          ctx.fillStyle = `hsla(${particle.hue}, 80%, ${particle.brightness}%, ${alpha * 0.8})`;
          
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
          ctx.fill();
          
          // Inner core
          ctx.globalAlpha = alpha * 0.8;
          ctx.shadowBlur = particle.size;
          ctx.fillStyle = `hsla(${particle.hue}, 90%, ${particle.brightness + 20}%, ${alpha})`;
          
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          
          // Bright center
          ctx.globalAlpha = alpha;
          ctx.shadowBlur = 0;
          ctx.fillStyle = `hsla(${particle.hue}, 100%, ${Math.min(particle.brightness + 40, 95)}%, ${alpha})`;
          
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.restore();
        }
        
        // Reset particle if dead or out of bounds
        if (particle.life >= particle.maxLife || 
            particle.x < -50 || particle.x > canvas.width + 50 ||
            particle.y < -50 || particle.y > canvas.height + 50) {
          
          // Respawn from edges or center
          const spawnFromCenter = Math.random() < 0.3;
          if (spawnFromCenter) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 100;
            particles.current[index] = {
              x: centerX + Math.cos(angle) * radius,
              y: centerY + Math.sin(angle) * radius,
              vx: 0,
              vy: 0,
              life: 0,
              maxLife: 100 + Math.random() * 100,
              hue: 280 + Math.random() * 40,
              brightness: 40 + Math.random() * 30,
              size: Math.random() * 3 + 1,
              glowSize: Math.random() * 8 + 4
            };
          } else {
            particles.current[index] = {
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              vx: 0,
              vy: 0,
              life: 0,
              maxLife: 100 + Math.random() * 100,
              hue: 280 + Math.random() * 40,
              brightness: 40 + Math.random() * 30,
              size: Math.random() * 3 + 1,
              glowSize: Math.random() * 8 + 4
            };
          }
        }
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    resize();
    animate();
    
    window.addEventListener('resize', resize);
    
    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);
  
  return (
    <div className={`relative ${containerClassName}`}>
      <div ref={containerRef} className="absolute inset-0 overflow-hidden">
        <canvas 
          ref={canvasRef}
          className="w-full h-full"
        />
      </div>
      <div className={`relative z-10 ${className}`}>
        {children}
      </div>
    </div>
  );
};