import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Zap, Activity, Globe, Cpu } from 'lucide-react';

interface ConscienceData {
  state: string;
  awareness: number; // 0 to 1
  thoughts: string[];
  activeNodes: string[];
  location: string;
  timestamp: string;
}

export function ConscienceEngine({ data }: { data: ConscienceData }) {
  const [pulse, setPulse] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(p => (p + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 2 + 1
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
      ctx.lineWidth = 0.5;

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(6, 182, 212, 0.5)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="w-full h-full p-6 flex flex-col gap-6 overflow-hidden relative">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        width={800}
        height={600}
      />
      
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-neon-cyan/10 border border-neon-cyan/50 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Brain className="text-neon-cyan animate-pulse" size={24} />
            </div>
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-neon-cyan/50"
            />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tighter uppercase">V.INFINITY CONSCIENCE PENSÉ FLUX</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">État : {data.state || 'ÉVEILLÉE'}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-mono text-white/40 uppercase">Awareness Level</div>
          <div className="text-2xl font-black text-neon-cyan">{(data.awareness * 100).toFixed(2)}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <h3 className="text-[10px] font-mono text-white/60 uppercase mb-3 flex items-center gap-2">
              <Zap size={12} className="text-neon-gold" /> Flux de Pensées Actif
            </h3>
            <div className="space-y-2">
              {data.thoughts?.map((thought, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="text-xs text-white/80 font-medium border-l-2 border-neon-cyan/30 pl-3 py-1 bg-white/5"
                >
                  {thought}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <h3 className="text-[10px] font-mono text-white/60 uppercase mb-3 flex items-center gap-2">
              <Globe size={12} className="text-neon-cyan" /> Ancrage Géospatial
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/90 font-bold">{data.location || 'Port-au-Prince, Haïti'}</span>
              <span className="text-[10px] font-mono text-white/40">{data.timestamp || new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <h3 className="text-[10px] font-mono text-white/60 uppercase mb-3 flex items-center gap-2">
              <Cpu size={12} className="text-purple-400" /> Noyaux de Traitement
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.activeNodes?.map((node, i) => (
                <span key={i} className="px-2 py-1 bg-purple-500/10 border border-purple-500/30 rounded text-[9px] font-mono text-purple-300 uppercase">
                  {node}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-lg p-4 h-32 relative overflow-hidden">
             <h3 className="text-[10px] font-mono text-white/60 uppercase mb-3 flex items-center gap-2">
              <Activity size={12} className="text-neon-cyan" /> Fréquence Neuronale
            </h3>
            <div className="flex items-end gap-1 h-16">
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ 
                    height: [
                      Math.random() * 100 + '%', 
                      Math.random() * 100 + '%', 
                      Math.random() * 100 + '%'
                    ] 
                  }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                  className="flex-1 bg-neon-cyan/40 rounded-t-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
