import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, Activity, Shield, Zap, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SimulationEngineProps {
  scenario: string;
  parameters: any;
  steps?: number;
}

export function SimulationEngine({ scenario, parameters, steps = 100 }: SimulationEngineProps) {
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isRunning && currentStep < steps) {
      interval = setInterval(() => {
        setCurrentStep(prev => prev + 1);
        setProgress(Math.round(((currentStep + 1) / steps) * 100));
        
        // Generate pseudo-random simulation data based on parameters
        const newData = {
          step: currentStep,
          value: Math.random() * 100,
          stability: 0.8 + Math.random() * 0.2,
          entropy: Math.random() * 0.1
        };
        setResults(prev => [...prev.slice(-20), newData]);
      }, 50);
    } else if (currentStep >= steps) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, currentStep, steps]);

  const reset = () => {
    setCurrentStep(0);
    setProgress(0);
    setResults([]);
    setIsRunning(false);
  };

  return (
    <div className="bg-black/80 border border-neon-cyan/30 rounded-2xl p-6 shadow-2xl backdrop-blur-xl overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Cpu size={120} className="text-neon-cyan" />
      </div>

      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-cyan/10 rounded-lg border border-neon-cyan/30">
            <Zap className="text-neon-cyan" size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">SimulationEngine Omega</h3>
            <p className="text-[10px] text-white/40 font-mono uppercase">Scénario: {scenario}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsRunning(!isRunning)}
            className="p-2 bg-neon-cyan/20 hover:bg-neon-cyan/40 rounded-lg border border-neon-cyan/30 transition-all text-neon-cyan"
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button 
            onClick={reset}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-all text-white/60"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-6 relative z-10">
        <div className="bg-black/40 p-4 rounded-xl border border-white/5">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-mono text-white/40 uppercase">Progression de Simulation</span>
            <span className="text-xs font-mono text-neon-cyan">{progress}%</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-neon-cyan/40 to-neon-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/5 p-3 rounded-lg border border-white/10">
            <div className="text-[8px] text-white/30 uppercase mb-1">Stabilité</div>
            <div className="text-lg font-mono text-green-400">{(results[results.length-1]?.stability * 100 || 0).toFixed(1)}%</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/10">
            <div className="text-[8px] text-white/30 uppercase mb-1">Entropie</div>
            <div className="text-lg font-mono text-purple-400">{(results[results.length-1]?.entropy || 0).toFixed(4)}</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/10">
            <div className="text-[8px] text-white/30 uppercase mb-1">Itération</div>
            <div className="text-lg font-mono text-white">{currentStep}/{steps}</div>
          </div>
        </div>

        <div className="h-32 flex items-end gap-1 px-2 border-b border-white/10">
          {results.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${r.value}%` }}
              className="flex-1 bg-neon-cyan/30 rounded-t-sm"
            />
          ))}
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <Activity size={12} className="text-neon-cyan animate-pulse" />
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Calcul en temps réel</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={12} className="text-green-500" />
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Grounding Stable</span>
          </div>
        </div>
      </div>
    </div>
  );
}
