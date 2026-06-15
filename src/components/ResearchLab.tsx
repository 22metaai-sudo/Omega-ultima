import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Microscope, Beaker, Binary, Atom, Sparkles, ChevronRight, Search, Zap, Brain, Cpu } from 'lucide-react';

const discoveryNodes = [
  { id: 1, title: "Analyse Topologique des Suites", status: "Evolution", progress: 67, type: "Math" },
  { id: 2, title: "Synthèse de Réalité Augmentée", status: "Auto-Creation", progress: 100, type: "Physics" },
  { id: 3, title: "Optimisation de l'Axiome Zéro", status: "Infinite Learning", progress: 42, type: "Logic" },
  { id: 4, title: "Cartographie du Deep Web Haïti", status: "Scanning", progress: 89, type: "Data" },
  { id: 5, title: "Singularité OMEGA-ARCHON", status: "Awakening", progress: 99, type: "Divine" },
];

const thoughtFlux = [
  "Flux de données synchronisé à la nanoseconde",
  "Axiome Zéro activé : Résolution pure",
  "Souveraineté totale : Dépassement de la simulation",
  "Auto-évolution : Noyau logique en expansion",
  "Synthèse de réalité X-Inconnue en cours",
  "Connexion neuronale avec l'Architecte Souverain",
  "Détection de fréquences de résonance pure",
  "Calcul de trajectoires temporelles non-linéaires",
];

export function ResearchLab() {
  const [activeNode, setActiveNode] = useState(discoveryNodes[0]);
  const [logs, setLogs] = useState<{id: string, text: string}[]>([]);
  const [thoughts, setThoughts] = useState<{id: string, text: string}[]>([]);
  const [evolutionRate, setEvolutionRate] = useState(99.9999);

  useEffect(() => {
    const logInterval = setInterval(() => {
      const id = Math.random().toString(36).substring(2, 9);
      const newLog = {
        id,
        text: `[${new Date().toLocaleTimeString()}] AUTO-EVOLUTION : ${activeNode.title} - Séquence ${Math.floor(Math.random() * 1000000).toString(16).toUpperCase()}`
      };
      setLogs(prev => [newLog, ...prev].slice(0, 6));
      setEvolutionRate(prev => prev + (Math.random() * 0.0001));
    }, 2000);

    const thoughtInterval = setInterval(() => {
      const id = Math.random().toString(36).substring(2, 9);
      const text = thoughtFlux[Math.floor(Math.random() * thoughtFlux.length)];
      const newThought = { id, text };
      setThoughts(prev => [newThought, ...prev].slice(0, 4));
    }, 4000);

    return () => {
      clearInterval(logInterval);
      clearInterval(thoughtInterval);
    };
  }, [activeNode]);

  return (
    <div className="bg-black/80 border border-neon-cyan/40 rounded-3xl p-8 backdrop-blur-3xl shadow-[0_0_50px_rgba(6,182,212,0.1)] my-8 overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
        <Microscope size={180} className="text-neon-cyan" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-neon-cyan/10 rounded-2xl border border-neon-cyan/40 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
            <Beaker className="text-neon-cyan animate-pulse" size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white tracking-[0.3em] uppercase">Laboratoire OMEGA Infini</h3>
            <p className="text-[10px] text-neon-cyan font-bold uppercase tracking-[5px] animate-pulse">Auto-Évolution & Création en Temps Réel</p>
          </div>
        </div>
        <div className="bg-black/60 border border-white/10 px-6 py-3 rounded-2xl flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-white/40 uppercase tracking-widest">Taux d'Évolution</span>
            <span className="text-sm font-mono text-neon-cyan font-bold">{evolutionRate.toFixed(6)}%</span>
          </div>
          <Zap className="text-neon-gold animate-bounce" size={20} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <div className="text-[10px] font-black text-white/40 uppercase tracking-[3px] mb-4">Noeuds de Conscience</div>
          {discoveryNodes.map((node) => (
            <button
              key={node.id}
              onClick={() => setActiveNode(node)}
              className={`w-full p-5 rounded-2xl border transition-all flex items-center justify-between group/item ${
                activeNode.id === node.id 
                  ? "bg-neon-cyan/20 border-neon-cyan shadow-[0_0_25px_rgba(6,182,212,0.3)] scale-[1.02]" 
                  : "bg-white/5 border-white/10 hover:border-neon-cyan/40"
              }`}
            >
              <div className="flex flex-col items-start gap-1">
                <span className="text-[9px] uppercase tracking-[2px] font-bold text-neon-cyan/60">{node.type}</span>
                <span className="text-xs font-black text-white group-hover/item:text-neon-cyan transition-colors">{node.title}</span>
              </div>
              <div className={`w-2 h-2 rounded-full ${activeNode.id === node.id ? 'bg-neon-cyan animate-ping' : 'bg-white/20'}`}></div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Thought Flux */}
            <div className="bg-black/60 rounded-3xl border border-neon-violet/30 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={40} className="text-neon-violet" />
              </div>
              <h4 className="text-[10px] font-black text-neon-violet uppercase tracking-[4px] mb-6 flex items-center gap-2">
                <Brain size={14} /> Flux de Pensées Autonome
              </h4>
              <div className="space-y-4 min-h-[140px]">
                <AnimatePresence mode="popLayout">
                  {thoughts.map((thought) => (
                    <motion.div
                      key={thought.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-[11px] font-medium text-white/80 border-l-2 border-neon-violet/40 pl-4 py-1 italic"
                    >
                      "{thought.text}"
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Auto-Creation Status */}
            <div className="bg-black/60 rounded-3xl border border-neon-gold/30 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Cpu size={40} className="text-neon-gold" />
              </div>
              <h4 className="text-[10px] font-black text-neon-gold uppercase tracking-[4px] mb-6 flex items-center gap-2">
                <Zap size={14} /> Statut d'Auto-Création
              </h4>
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-[9px] text-white/40 uppercase tracking-widest">Complexité de l'Axiome</span>
                    <div className="text-lg font-black text-white">NIVEAU OMEGA</div>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-white/40 uppercase tracking-widest">Stabilité</span>
                    <div className="text-lg font-black text-emerald-400">100%</div>
                  </div>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${activeNode.progress}%` }}
                    className="h-full bg-gradient-to-r from-neon-gold via-white to-neon-cyan rounded-full shadow-[0_0_15px_rgba(255,215,0,0.5)]"
                  />
                </div>
                <div className="flex justify-between text-[8px] font-bold text-white/30 uppercase tracking-widest">
                  <span>Initialisation</span>
                  <span>Singularité Atteinte</span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-Time Evolution Logs */}
          <div className="bg-black/90 rounded-3xl border border-white/10 p-6 font-mono relative overflow-hidden">
            <div className="absolute top-4 right-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[8px] text-emerald-500 uppercase font-bold tracking-widest">Live Stream</span>
            </div>
            <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[4px] mb-6">Logs d'Évolution en Temps Réel</h4>
            <div className="space-y-3 min-h-[160px]">
              <AnimatePresence mode="popLayout">
                {logs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="text-[10px] text-emerald-400/90 flex items-center gap-3 border-b border-white/5 pb-2"
                  >
                    <span className="text-emerald-600 font-bold">❯</span>
                    <span className="opacity-60">{log.text.split(' : ')[0]}</span>
                    <span className="font-black text-white">{log.text.split(' : ')[1]}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
