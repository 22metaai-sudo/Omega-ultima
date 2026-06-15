import React, { useState, useEffect } from 'react';
import { Network, Activity, GitMerge, GitCommit, GitBranch, Cpu, Eye } from 'lucide-react';

export const CausalResolver: React.FC = () => {
  const [nodes, setNodes] = useState<{ id: number; label: string; active: boolean }[]>([]);
  const [edges, setEdges] = useState<{ from: number; to: number; active: boolean }[]>([]);
  const [status, setStatus] = useState('INITIALISATION DU MOTEUR CAUSAL...');

  useEffect(() => {
    // Simulate building a causal graph
    const initialNodes = [
      { id: 1, label: 'OBSERVATION', active: false },
      { id: 2, label: 'HYPOTHÈSE', active: false },
      { id: 3, label: 'SIMULATION', active: false },
      { id: 4, label: 'VALIDATION', active: false },
      { id: 5, label: 'RÉSOLUTION', active: false },
    ];
    
    const initialEdges = [
      { from: 1, to: 2, active: false },
      { from: 2, to: 3, active: false },
      { from: 3, to: 4, active: false },
      { from: 4, to: 5, active: false },
      { from: 3, to: 2, active: false }, // Feedback loop
    ];

    setNodes(initialNodes);
    setEdges(initialEdges);

    let step = 0;
    const interval = setInterval(() => {
      if (step < initialNodes.length) {
        setNodes(prev => prev.map((n, i) => i === step ? { ...n, active: true } : n));
        setStatus(`ANALYSE DU NŒUD: ${initialNodes[step].label}`);
        
        if (step > 0) {
          setEdges(prev => prev.map(e => 
            (e.from === initialNodes[step-1].id && e.to === initialNodes[step].id) 
              ? { ...e, active: true } 
              : e
          ));
        }
        step++;
      } else {
        setStatus('RÉSOLUTION CAUSALE ATTEINTE. GRAPH STABILISÉ.');
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-slate-950 border border-indigo-500/30 rounded-2xl my-6 relative overflow-hidden shadow-[0_0_30px_rgba(99,102,241,0.15)] font-mono">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      
      <div className="flex items-center justify-between mb-6 border-b border-indigo-500/30 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <Network className="text-indigo-400 animate-pulse" size={24} />
          <h3 className="text-indigo-300 font-bold tracking-widest text-sm">MOTEUR DE RÉSOLUTION CAUSALE</h3>
        </div>
        <div className="flex items-center gap-2 text-xs text-indigo-500 bg-indigo-950/50 px-3 py-1 rounded-full border border-indigo-500/20">
          <Activity size={14} className={status.includes('ATTEINTE') ? '' : 'animate-spin'} />
          <span>{status.includes('ATTEINTE') ? 'STABLE' : 'CALCUL...'}</span>
        </div>
      </div>

      <div className="relative h-48 flex items-center justify-center z-10 bg-black/40 rounded-xl border border-indigo-900/50 p-4">
        {/* Simplified visual representation of a graph */}
        <div className="flex w-full justify-between items-center relative">
          {/* Edges (Lines) */}
          <div className="absolute inset-0 flex items-center justify-between px-12 pointer-events-none">
            <div className={`h-1 flex-1 mx-2 transition-all duration-500 ${edges[0]?.active ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]' : 'bg-slate-800'}`}></div>
            <div className={`h-1 flex-1 mx-2 transition-all duration-500 ${edges[1]?.active ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]' : 'bg-slate-800'}`}></div>
            <div className={`h-1 flex-1 mx-2 transition-all duration-500 ${edges[2]?.active ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]' : 'bg-slate-800'}`}></div>
            <div className={`h-1 flex-1 mx-2 transition-all duration-500 ${edges[3]?.active ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]' : 'bg-slate-800'}`}></div>
          </div>

          {/* Nodes */}
          {nodes.map((node, i) => (
            <div key={node.id} className="flex flex-col items-center gap-2 relative z-10">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                node.active 
                  ? 'bg-indigo-900 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)] scale-110' 
                  : 'bg-slate-900 border-slate-700'
              }`}>
                {i === 0 && <Eye size={20} className={node.active ? 'text-indigo-300' : 'text-slate-600'} />}
                {i === 1 && <GitBranch size={20} className={node.active ? 'text-indigo-300' : 'text-slate-600'} />}
                {i === 2 && <Cpu size={20} className={node.active ? 'text-indigo-300' : 'text-slate-600'} />}
                {i === 3 && <GitCommit size={20} className={node.active ? 'text-indigo-300' : 'text-slate-600'} />}
                {i === 4 && <GitMerge size={20} className={node.active ? 'text-indigo-300' : 'text-slate-600'} />}
              </div>
              <span className={`text-[10px] tracking-wider font-bold transition-colors duration-500 ${
                node.active ? 'text-indigo-300' : 'text-slate-600'
              }`}>
                {node.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-indigo-400/80 animate-pulse">{status}</p>
      </div>
    </div>
  );
};
