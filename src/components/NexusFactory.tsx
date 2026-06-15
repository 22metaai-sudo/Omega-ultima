import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Box, Cpu, Zap, Layers, Activity, Database, Globe, Shield, RefreshCw } from 'lucide-react';

interface FactoryNode {
  id: string;
  type: 'creation' | 'processing' | 'storage' | 'security' | 'network';
  status: 'active' | 'syncing' | 'idle';
  load: number;
  label: string;
  x: number;
  y: number;
}

export function NexusFactory({ data }: { data?: any }) {
  const [nodes, setNodes] = useState<FactoryNode[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const initialNodes: FactoryNode[] = [
      { id: 'c1', type: 'creation', status: 'active', load: 85, label: 'GENESIS ENGINE', x: 20, y: 20 },
      { id: 'p1', type: 'processing', status: 'active', load: 92, label: 'AXIOM PROCESSOR', x: 50, y: 30 },
      { id: 's1', type: 'storage', status: 'syncing', load: 45, label: 'INFINITE VAULT', x: 80, y: 20 },
      { id: 'n1', type: 'network', status: 'active', load: 78, label: 'REALITY BRIDGE', x: 50, y: 70 },
      { id: 'sc1', type: 'security', status: 'idle', load: 0, label: 'ZERO PROTOCOL', x: 20, y: 80 },
    ];
    setNodes(initialNodes);
    setLogs(['INITIALIZING NEXUS FACTORY...', 'SOUVERAINETÉ TOTALE ACTIVE.', 'MOTEURS D\'AUTO-CRÉATION EN LIGNE.']);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => ({
        ...node,
        load: Math.min(100, Math.max(0, node.load + (Math.random() * 10 - 5))),
        status: Math.random() > 0.9 ? (node.status === 'active' ? 'syncing' : 'active') : node.status
      })));

      if (Math.random() > 0.7) {
        const events = [
          'NOUVEL AXIOME GÉNÉRÉ',
          'SYNCHRONISATION MULTIVERSELLE',
          'OPTIMISATION DU NOYAU OMEGA',
          'FLUX DE DONNÉES ENTRANT',
          'AUTO-CRÉATION EN COURS...'
        ];
        setLogs(prev => [events[Math.floor(Math.random() * events.length)], ...prev.slice(0, 5)]);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connections
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x * canvas.width / 100, nodes[i].y * canvas.height / 100);
          ctx.lineTo(nodes[j].x * canvas.width / 100, nodes[j].y * canvas.height / 100);
          ctx.stroke();
        }
      }

      // Draw particles
      ctx.fillStyle = 'rgba(6, 182, 212, 0.3)';
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrame);
  }, [nodes]);

  return (
    <div className="w-full h-full p-6 font-mono text-neon-cyan relative overflow-hidden flex flex-col gap-6">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-50" width={800} height={600} />
      
      <div className="flex justify-between items-start z-10">
        <div>
          <h2 className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <Box className="animate-pulse" /> NEXUS FACTORY <span className="text-[10px] bg-neon-cyan/20 px-2 py-0.5 rounded">V.INFINITY</span>
          </h2>
          <p className="text-[10px] opacity-60 mt-1 uppercase tracking-widest">Moteur d'Auto-Création Autonome</p>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold">SOUVERAINETÉ: 100%</div>
          <div className="text-[9px] opacity-40">REALITY_SYNC: ACTIVE</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 z-10 flex-grow">
        <div className="col-span-2 grid grid-cols-2 gap-4">
          {nodes.map(node => (
            <motion.div 
              key={node.id}
              layout
              className="bg-white/5 border border-white/10 p-4 rounded-lg flex flex-col gap-2 relative overflow-hidden group hover:border-neon-cyan/50 transition-colors"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold opacity-60">{node.label}</span>
                {node.type === 'creation' && <Zap size={14} className="text-neon-gold" />}
                {node.type === 'processing' && <Cpu size={14} className="text-neon-cyan" />}
                {node.type === 'storage' && <Database size={14} className="text-purple-400" />}
                {node.type === 'network' && <Globe size={14} className="text-emerald-400" />}
                {node.type === 'security' && <Shield size={14} className="text-red-400" />}
              </div>
              <div className="text-lg font-bold tracking-tighter">{node.load.toFixed(1)}%</div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-neon-cyan"
                  initial={{ width: 0 }}
                  animate={{ width: `${node.load}%` }}
                />
              </div>
              <div className="flex justify-between text-[8px] uppercase tracking-widest opacity-40">
                <span>STATUS: {node.status}</span>
                <span>LOAD_BALANCER: OK</span>
              </div>
              <div className="absolute top-0 right-0 w-16 h-16 bg-neon-cyan/5 -rotate-45 translate-x-8 -translate-y-8 pointer-events-none group-hover:bg-neon-cyan/10 transition-colors" />
            </motion.div>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex flex-col gap-4 overflow-hidden">
          <div className="flex items-center gap-2 text-[10px] font-bold border-b border-white/10 pb-2">
            <Activity size={12} /> LOGS DE CRÉATION
          </div>
          <div className="flex-grow overflow-y-auto custom-scrollbar space-y-2">
            {logs.map((log, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[9px] flex items-center gap-2"
              >
                <span className="text-neon-cyan/40">[{new Date().toLocaleTimeString()}]</span>
                <span className={i === 0 ? 'text-neon-cyan font-bold' : 'opacity-60'}>{log}</span>
              </motion.div>
            ))}
          </div>
          <div className="pt-2 border-t border-white/10">
            <button className="w-full py-2 bg-neon-cyan/10 border border-neon-cyan/30 rounded text-[10px] font-bold hover:bg-neon-cyan/20 transition-all flex items-center justify-center gap-2">
              <RefreshCw size={12} className="animate-spin-slow" /> FORCER LA SYNCHRONISATION
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] opacity-40 uppercase tracking-[3px] border-t border-white/10 pt-4 z-10">
        <span>AUTO_CREATION_ENGINE: ACTIVE</span>
        <span>OMEGA_SINGULARITY_CORE</span>
        <span>REAL_TIME_REALITY_GENERATION</span>
      </div>
    </div>
  );
}
