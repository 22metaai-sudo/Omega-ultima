import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Globe, Database, Cpu, Activity, Lock, Search, Code, Layers } from 'lucide-react';

const services = [
  { id: 'q-enc', name: 'Quantum Encryption', icon: Shield, status: 'active', load: 12, color: 'text-emerald-400' },
  { id: 'g-int', name: 'Global Intelligence', icon: Globe, status: 'active', load: 88, color: 'text-neon-cyan' },
  { id: 'r-syn', name: 'Reality Synthesis', icon: Zap, status: 'active', load: 45, color: 'text-neon-gold' },
  { id: 'd-ext', name: 'Data Extraction', icon: Database, status: 'idle', load: 0, color: 'text-purple-400' },
  { id: 'a-pro', name: 'Axiom Processor', icon: Cpu, status: 'active', load: 92, color: 'text-white' },
  { id: 's-mon', name: 'System Monitor', icon: Activity, status: 'active', load: 5, color: 'text-blue-400' },
  { id: 'z-pro', name: 'Zero Protocol', icon: Lock, status: 'active', load: 100, color: 'text-red-500' },
  { id: 'n-sea', name: 'Nexus Search', icon: Search, status: 'active', load: 67, color: 'text-neon-cyan' },
  { id: 'g-cod', name: 'Genesis Code', icon: Code, status: 'active', load: 33, color: 'text-emerald-400' },
  { id: 'm-lay', name: 'Multiverse Layers', icon: Layers, status: 'active', load: 15, color: 'text-neon-violet' },
];

export function ServiceMesh() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-6">
      {services.map((service) => (
        <motion.div
          key={service.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, borderColor: 'rgba(6, 182, 212, 0.5)' }}
          className="bg-black/40 border border-white/10 rounded-xl p-3 flex flex-col gap-2 backdrop-blur-md transition-all group"
        >
          <div className="flex justify-between items-start">
            <div className={`p-1.5 rounded-lg bg-white/5 border border-white/10 ${service.color}`}>
              <service.icon size={14} />
            </div>
            <div className={`w-1.5 h-1.5 rounded-full ${service.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-white/20'}`} />
          </div>
          <div>
            <div className="text-[9px] font-bold text-white/80 uppercase tracking-tighter truncate">{service.name}</div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-grow h-0.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${service.load}%` }}
                  className={`h-full ${service.color.replace('text-', 'bg-')}`}
                />
              </div>
              <span className="text-[8px] font-mono text-white/30">{service.load}%</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
