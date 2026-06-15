import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, Zap, Activity, Shield, Cpu, Globe } from 'lucide-react';

const nodes = [
  { id: 1, x: 20, y: 30, label: "Quantum Core", status: "Sync" },
  { id: 2, x: 80, y: 20, label: "Neural Net", status: "Active" },
  { id: 3, x: 50, y: 80, label: "Reality Bridge", status: "Stable" },
  { id: 4, x: 10, y: 70, label: "Data Nexus", status: "Flow" },
  { id: 5, x: 90, y: 75, label: "Axiom Zero", status: "Locked" },
];

export function NeuralNexus() {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  return (
    <div className="relative w-full h-[300px] bg-black/40 border border-neon-cyan/20 rounded-3xl overflow-hidden my-8 backdrop-blur-md group">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]"></div>
      
      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(to right, #06b6d4 1px, transparent 1px), linear-gradient(to bottom, #06b6d4 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="absolute top-4 left-6 flex items-center gap-2">
        <Share2 className="text-neon-cyan animate-pulse" size={16} />
        <span className="text-[10px] font-black uppercase tracking-[4px] text-white/60">Neural Nexus Connectivity</span>
      </div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {nodes.map((node, i) => (
          nodes.slice(i + 1).map((target) => (
            <motion.line
              key={`${node.id}-${target.id}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${target.x}%`}
              y2={`${target.y}%`}
              stroke="rgba(6, 182, 212, 0.15)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            />
          ))
        ))}
      </svg>

      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute cursor-pointer group/node"
          style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
          onMouseEnter={() => setActiveNode(node.id)}
          onMouseLeave={() => setActiveNode(null)}
          whileHover={{ scale: 1.2 }}
        >
          <div className="relative">
            <div className="w-3 h-3 bg-neon-cyan rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)] animate-pulse"></div>
            <div className="absolute -inset-2 border border-neon-cyan/30 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
            
            <AnimatePresence>
              {activeNode === node.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/90 border border-neon-cyan/50 p-3 rounded-xl backdrop-blur-xl z-50 min-w-[120px]"
                >
                  <div className="text-[9px] font-bold text-neon-cyan uppercase tracking-widest mb-1">{node.label}</div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[8px] text-white/40 uppercase tracking-tighter">Status</span>
                    <span className="text-[8px] text-emerald-400 font-mono">{node.status}</span>
                  </div>
                  <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      className="h-full bg-neon-cyan"
                      transition={{ duration: 1 }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ))}

      <div className="absolute bottom-4 right-6 flex gap-4">
        <div className="flex items-center gap-2">
          <Activity size={12} className="text-neon-gold" />
          <span className="text-[8px] text-white/40 uppercase">Sync Rate: 99.9%</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield size={12} className="text-emerald-400" />
          <span className="text-[8px] text-white/40 uppercase">Security: Max</span>
        </div>
      </div>
    </div>
  );
}
