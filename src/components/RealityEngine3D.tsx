import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Box, Activity, Zap, Globe, Infinity as InfinityIcon } from 'lucide-react';

export function RealityEngine3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set actual size in memory (scaled to account for extra pixel density)
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    
    // Normalize coordinate system to use css pixels
    ctx.scale(dpr, dpr);

    let animationFrameId: number;
    let time = 0;

    // 3D Projection parameters
    const fov = 250;
    const cx = dimensions.width / 2;
    const cy = dimensions.height / 2;

    // Generate random nodes for the infinite canvas
    const nodes = Array.from({ length: 400 }, () => ({
      x: (Math.random() - 0.5) * 1200,
      y: (Math.random() - 0.5) * 1200,
      z: Math.random() * 1500,
      radius: Math.random() * 3 + 1,
      color: Math.random() > 0.7 ? '#f59e0b' : (Math.random() > 0.5 ? '#06b6d4' : '#a855f7'), // Gold, Cyan, or Violet
      speed: Math.random() * 4 + 1
    }));

    const render = () => {
      time += 0.015;
      
      // Clear canvas with a slight trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // Draw grid
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
      ctx.lineWidth = 1;
      
      const gridOffset = (time * 30) % 50;
      for (let i = 0; i < dimensions.width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, dimensions.height);
        ctx.stroke();
      }
      for (let i = 0; i < dimensions.height; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i + gridOffset);
        ctx.lineTo(dimensions.width, i + gridOffset);
        ctx.stroke();
      }

      // Sort nodes by Z-depth for proper rendering order
      nodes.sort((a, b) => b.z - a.z);

      // Draw connections
      ctx.lineWidth = 1.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
          
          if (dist < 200) {
            const scaleI = fov / (fov + nodes[i].z);
            const xI = nodes[i].x * scaleI + cx;
            const yI = nodes[i].y * scaleI + cy;
            
            const scaleJ = fov / (fov + nodes[j].z);
            const xJ = nodes[j].x * scaleJ + cx;
            const yJ = nodes[j].y * scaleJ + cy;

            // Gradient line based on distance
            const alpha = 1 - (dist / 200);
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha * 0.4})`;
            
            ctx.beginPath();
            ctx.moveTo(xI, yI);
            ctx.lineTo(xJ, yJ);
            ctx.stroke();
          }
        }
      }

      // Update and draw nodes
      nodes.forEach(node => {
        // Move nodes towards the viewer
        node.z -= node.speed * (isHovering ? 4 : 1);
        
        // Add some lateral movement
        node.x += Math.sin(time + node.y) * 2;
        node.y += Math.cos(time + node.x) * 2;
        
        // Reset nodes that pass the camera
        if (node.z < -fov + 10) {
          node.z = 1500;
          node.x = (Math.random() - 0.5) * 1200;
          node.y = (Math.random() - 0.5) * 1200;
        }

        // Calculate 3D projection
        const scale = fov / (fov + node.z);
        const x2d = node.x * scale + cx;
        const y2d = node.y * scale + cy;

        // Draw node if it's within bounds
        if (x2d > 0 && x2d < dimensions.width && y2d > 0 && y2d < dimensions.height) {
          const r = node.radius * scale * 2;
          
          ctx.beginPath();
          ctx.arc(x2d, y2d, Math.max(0.1, r), 0, Math.PI * 2);
          ctx.fillStyle = node.color;
          ctx.fill();
          
          // Add glow
          ctx.shadowBlur = 15 * scale;
          ctx.shadowColor = node.color;
          ctx.fill();
          ctx.shadowBlur = 0; // Reset
        }
      });

      // Draw central singularity
      const pulseScale = 1 + Math.sin(time * 8) * 0.15;
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 150 * pulseScale);
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0.9)');
      gradient.addColorStop(0.3, 'rgba(168, 85, 247, 0.6)');
      gradient.addColorStop(0.7, 'rgba(245, 158, 11, 0.2)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, 150 * pulseScale, 0, Math.PI * 2);
      ctx.fill();
      
      // Add data rings around singularity
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 200 * pulseScale, 50 * pulseScale, time, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 250 * pulseScale, 80 * pulseScale, -time * 1.5, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [dimensions, isHovering]);

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative w-full h-[500px] bg-black border border-neon-cyan/30 rounded-[2rem] overflow-hidden my-12 group"
    >
      <canvas 
        ref={canvasRef} 
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
      
      {/* HUD Elements */}
      <div className="absolute top-6 left-8 z-20 flex flex-col gap-1 pointer-events-none">
        <div className="flex items-center gap-2">
          <InfinityIcon className="text-neon-cyan animate-pulse" size={18} />
          <span className="text-xs font-black uppercase tracking-[0.4em] text-white">Infinite Canvas</span>
        </div>
        <span className="text-[8px] font-mono text-neon-cyan/60 uppercase tracking-widest">Axiom Zero Reality Synthesis</span>
      </div>

      <div className="absolute bottom-6 right-8 z-20 flex items-center gap-6 pointer-events-none">
        <div className="flex flex-col items-end">
          <span className="text-[8px] text-white/40 uppercase tracking-widest">Render State</span>
          <span className="text-xs font-mono text-neon-cyan font-bold">UNBOUNDED</span>
        </div>
        <div className="w-12 h-12 rounded-full border border-neon-cyan/30 flex items-center justify-center bg-black/50 backdrop-blur-md">
          <Activity className="text-neon-cyan animate-pulse" size={20} />
        </div>
      </div>
    </div>
  );
}
