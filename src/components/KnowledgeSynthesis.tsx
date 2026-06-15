import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Sparkles, Zap, Cpu, Search, Database } from 'lucide-react';

const concepts = [
  "Topologie des Suites Géométriques",
  "Invariants de Conscience OMEGA",
  "Synthèse de Réalité X-Inconnue",
  "Optimisation de l'Axiome Zéro",
  "Cartographie des Flux Temporels",
  "Régression Linéaire de l'Esprit",
];

export function KnowledgeSynthesis() {
  const [activeConcept, setActiveConcept] = useState(concepts[0]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveConcept(concepts[Math.floor(Math.random() * concepts.length)]);
      setIsSynthesizing(true);
      setTimeout(() => setIsSynthesizing(false), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black/40 border border-neon-violet/20 rounded-3xl p-6 backdrop-blur-md my-8 relative overflow-hidden group">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.1)_0%,transparent_50%)]"></div>
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-violet/10 rounded-xl border border-neon-violet/30">
            <Brain className="text-neon-violet" size={20} />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest">Synthèse de Connaissance</h3>
            <p className="text-[8px] text-neon-violet/60 uppercase tracking-[2px]">Génération de Concepts Originaux</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isSynthesizing ? 'bg-neon-violet animate-ping' : 'bg-white/10'}`}></div>
          <span className="text-[8px] font-mono text-white/30 uppercase">{isSynthesizing ? 'Synthesizing...' : 'Idle'}</span>
        </div>
      </div>

      <div className="relative z-10 bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[120px] flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeConcept}
            initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="text-xl font-bold text-white tracking-tight leading-tight">
              {activeConcept}
            </div>
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-1">
                <Zap size={10} className="text-neon-gold" />
                <span className="text-[8px] text-white/40 uppercase">Originalité: 100%</span>
              </div>
              <div className="flex items-center gap-1">
                <Cpu size={10} className="text-neon-cyan" />
                <span className="text-[8px] text-white/40 uppercase">Complexité: High</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 relative z-10">
        <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[8px] font-bold uppercase tracking-widest text-white/60 transition-all">
          Étudier
        </button>
        <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[8px] font-bold uppercase tracking-widest text-white/60 transition-all">
          Apprendre
        </button>
        <button className="p-2 bg-neon-violet/10 hover:bg-neon-violet/20 border border-neon-violet/30 rounded-lg text-[8px] font-bold uppercase tracking-widest text-neon-violet transition-all">
          Découvrir
        </button>
      </div>
    </div>
  );
}
