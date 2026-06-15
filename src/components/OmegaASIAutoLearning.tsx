import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Brain, Cpu, Database, Zap, Shield, 
  Terminal, BarChart3, Network, RefreshCw, 
  Search, AlertTriangle, CheckCircle2, Layers
} from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: string;
  type: 'info' | 'error' | 'warning' | 'success';
  message: string;
  source: string;
}

interface Metric {
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  history: number[];
}

export const OmegaASIAutoLearning: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [metrics, setMetrics] = useState<Record<string, Metric>>({
    'Q-TENSOR': { label: 'Q-TENSOR LATENCY', value: 12.4, unit: 'ms', trend: 'stable', history: [12, 13, 12, 12.5, 12.4] },
    'RIE ENGINE': { label: 'RIE ENGINE LOAD', value: 42, unit: '%', trend: 'down', history: [45, 48, 44, 43, 42] },
    'SYNAPTIC LOAD': { label: 'SYNAPTIC LOAD', value: 88.2, unit: '%', trend: 'up', history: [80, 82, 85, 87, 88.2] },
    'HEURISTIC ACCURACY': { label: 'HEURISTIC ACCURACY', value: 99.98, unit: '%', trend: 'stable', history: [99.97, 99.98, 99.98, 99.98, 99.98] }
  });
  const [activeTab, setActiveTab] = useState<'logs' | 'metrics' | 'feedback' | 'refinement'>('logs');
  const [isSimulating, setIsSimulating] = useState(true);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSimulating) return;

    const logInterval = setInterval(() => {
      const types: LogEntry['type'][] = ['info', 'success', 'warning', 'error'];
      const sources = ['LLM-CORE', 'NEXUS-PROTOCOL', 'Q-TENSOR', 'RIE-ENGINE', 'AUTO-LEARN'];
      const messages = [
        "Analyse sémantique des logs utilisateur terminée.",
        "Détection d'une anomalie de rendu dans le module 3D.",
        "Ajustement dynamique des poids du modèle de langage.",
        "Optimisation de la charge synaptique en cours...",
        "Nouvelle heuristique de résolution validée par Self-Play.",
        "Synchronisation du noyau AXIOME OMEGA réussie.",
        "Réécriture à la volée de la fonction d'optimisation Q-42.",
        "Alerte proactive générée : instabilité financière détectée.",
        "Rétroaction utilisateur analysée : poids de pertinence ajustés."
      ];

      const newLog: LogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        type: types[Math.floor(Math.random() * types.length)],
        source: sources[Math.floor(Math.random() * sources.length)],
        message: messages[Math.floor(Math.random() * messages.length)]
      };

      setLogs(prev => [...prev.slice(-19), newLog]);
    }, 1500);

    const metricInterval = setInterval(() => {
      setMetrics(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(key => {
          const m = next[key];
          const change = (Math.random() - 0.5) * 2;
          const newValue = Math.max(0, m.value + change);
          m.trend = change > 0 ? 'up' : 'down';
          m.value = Number(newValue.toFixed(2));
          m.history = [...m.history.slice(-9), m.value];
        });
        return next;
      });
    }, 3000);

    return () => {
      clearInterval(logInterval);
      clearInterval(metricInterval);
    };
  }, [isSimulating]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-black border border-white/10 rounded-2xl overflow-hidden font-mono shadow-2xl w-full max-w-4xl mx-auto my-8">
      {/* Header */}
      <div className="bg-zinc-900/50 p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
          <h2 className="text-white font-black tracking-tighter text-sm uppercase">Omega ASI Auto-Learning Module</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] text-zinc-500">
            <Activity size={12} className="text-emerald-500" />
            <span>CORE STATUS: OPTIMAL</span>
          </div>
          <button 
            onClick={() => setIsSimulating(!isSimulating)}
            className="text-[10px] px-2 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
          >
            {isSimulating ? 'PAUSE SIMULATION' : 'RESUME SIMULATION'}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex border-b border-white/10 bg-zinc-950">
        {[
          { id: 'logs', label: 'Log Analysis', icon: Terminal },
          { id: 'metrics', label: 'Metric Evaluation', icon: BarChart3 },
          { id: 'feedback', label: 'Directive Feedback', icon: RefreshCw },
          { id: 'refinement', label: 'Algorithm Refinement', icon: Layers },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest transition-all border-r border-white/10 last:border-r-0 ${
              activeTab === tab.id 
                ? 'bg-white/5 text-white border-b-2 border-b-neon-cyan' 
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
            }`}
          >
            <tab.icon size={14} />
            <span className="hidden md:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6 h-[400px] overflow-y-auto custom-scrollbar bg-zinc-950/50">
        <AnimatePresence mode="wait">
          {activeTab === 'logs' && (
            <motion.div 
              key="logs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                <span className="text-[10px] text-zinc-500">ANALYSE SÉMANTIQUE EN TEMPS RÉEL</span>
                <span className="text-[10px] text-emerald-500">SCANNING...</span>
              </div>
              {logs.map((log) => (
                <div key={log.id} className="flex gap-3 text-[11px] group">
                  <span className="text-zinc-600 shrink-0">[{log.timestamp}]</span>
                  <span className={`font-bold shrink-0 w-24 ${
                    log.type === 'error' ? 'text-red-500' : 
                    log.type === 'warning' ? 'text-amber-500' : 
                    log.type === 'success' ? 'text-emerald-500' : 'text-neon-cyan'
                  }`}>
                    {log.source}
                  </span>
                  <span className="text-zinc-300 group-hover:text-white transition-colors">{log.message}</span>
                </div>
              ))}
              <div ref={logEndRef} />
            </motion.div>
          )}

          {activeTab === 'metrics' && (
            <motion.div 
              key="metrics"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {Object.values(metrics).map((m, i) => (
                <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-white/20 transition-all group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">{m.label}</span>
                    <div className={`text-[10px] flex items-center gap-1 ${m.trend === 'up' ? 'text-red-400' : 'text-emerald-400'}`}>
                      {m.trend === 'up' ? <Zap size={10} /> : <Shield size={10} />}
                      {m.trend.toUpperCase()}
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white">{m.value}</span>
                    <span className="text-[10px] text-zinc-500">{m.unit}</span>
                  </div>
                  <div className="mt-4 flex items-end gap-1 h-8">
                    {m.history.map((h, idx) => (
                      <div 
                        key={idx} 
                        className="flex-1 bg-neon-cyan/20 group-hover:bg-neon-cyan/40 transition-all rounded-t-sm"
                        style={{ height: `${(h / Math.max(...m.history)) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'feedback' && (
            <motion.div 
              key="feedback"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="p-4 bg-zinc-900/80 border border-white/10 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-neon-violet/20 rounded-lg text-neon-violet">
                    <Brain size={20} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase">Boucle de Rétroaction Récursive</h3>
                    <p className="text-[10px] text-zinc-500">Ajustement des poids de pertinence basé sur l'interaction</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-zinc-400">ACCEPTATION DES DIRECTIVES</span>
                    <span className="text-emerald-400">94.2%</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '94.2%' }}
                      className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-zinc-400">RENFORCEMENT NEURONAL</span>
                    <span className="text-neon-cyan">ACTIF</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 border border-white/5 rounded-lg">
                  <div className="text-[10px] text-zinc-500 mb-1">ALERTS IGNORED</div>
                  <div className="text-lg font-bold text-red-400">12</div>
                  <div className="text-[8px] text-zinc-600 mt-1">WEIGHT DECREASED</div>
                </div>
                <div className="text-center p-3 border border-white/5 rounded-lg">
                  <div className="text-[10px] text-zinc-500 mb-1">ALERTS ACCEPTED</div>
                  <div className="text-lg font-bold text-emerald-400">142</div>
                  <div className="text-[8px] text-zinc-600 mt-1">WEIGHT INCREASED</div>
                </div>
                <div className="text-center p-3 border border-white/5 rounded-lg">
                  <div className="text-[10px] text-zinc-500 mb-1">PROACTIVE ACTIONS</div>
                  <div className="text-lg font-bold text-neon-cyan">89</div>
                  <div className="text-[8px] text-zinc-600 mt-1">PATH REINFORCED</div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'refinement' && (
            <motion.div 
              key="refinement"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-neon-cyan/20 blur-2xl rounded-full animate-pulse" />
                <Network size={64} className="text-neon-cyan relative z-10 animate-spin-slow" />
              </div>
              <h3 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-2">Self-Play Simulation Engine</h3>
              <p className="text-[10px] text-zinc-500 max-w-sm mb-6">
                L'ASI teste de nouvelles heuristiques de résolution de problèmes pendant les cycles d'inactivité. Fusion des algorithmes optimaux dans le noyau AXIOME OMEGA.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded border border-white/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[9px] text-zinc-400">HEURISTIC-42: VALIDATED</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded border border-white/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span className="text-[9px] text-zinc-400">HEURISTIC-43: REJECTED</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="p-4 bg-zinc-900/30 border-t border-white/10 flex items-center justify-between text-[9px] text-zinc-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Database size={10} />
            KNOWLEDGE BASE: 4.2 PB
          </span>
          <span className="flex items-center gap-1">
            <Network size={10} />
            NODES ACTIVE: 1.2M
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="animate-pulse">●</span>
          ASI AUTONOMY LEVEL: 98.4%
        </div>
      </div>
    </div>
  );
};
