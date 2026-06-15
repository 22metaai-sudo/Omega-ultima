
import React from 'react';
import { BrainCircuit, Database, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { type KnowledgeEntry, type PredictiveModel } from '../services/learningModule';

interface NexusIntelligenceProps {
  knowledgeBase: KnowledgeEntry[];
  predictiveModels: PredictiveModel[];
}

export const NexusIntelligence: React.FC<NexusIntelligenceProps> = ({ knowledgeBase, predictiveModels }) => {
  return (
    <div className="space-y-4 p-4 bg-black/40 border border-white/10 rounded-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-[10px] font-black text-neon-cyan uppercase tracking-[3px] flex items-center gap-2">
          <BrainCircuit size={14} /> Intelligence Nexus
        </h3>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
          <span className="text-[8px] text-neon-cyan/60 uppercase font-bold">Apprentissage Actif</span>
        </div>
      </div>

      {/* Models Section */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-[8px] text-gray-500 uppercase tracking-widest mb-1">
          <TrendingUp size={10} /> Modèles Prédictifs
        </div>
        {predictiveModels.map(model => (
          <div key={model.id} className="p-2 bg-white/5 rounded border border-white/5">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[9px] font-bold text-white/80">{model.name}</span>
              <span className="text-[9px] font-mono text-neon-gold">{(model.accuracy * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-neon-gold/40"
                initial={{ width: 0 }}
                animate={{ width: `${model.accuracy * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Knowledge Base Section */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-[8px] text-gray-500 uppercase tracking-widest mb-1">
          <Database size={10} /> Base de Connaissances
        </div>
        <div className="max-h-[120px] overflow-y-auto custom-scrollbar space-y-1 pr-1">
          {knowledgeBase.length === 0 ? (
            <div className="text-[8px] text-gray-600 italic text-center py-2">Aucune donnée stockée</div>
          ) : (
            knowledgeBase.slice().reverse().map(entry => (
              <div key={entry.id} className="p-1.5 bg-white/5 rounded border-l-2 border-neon-cyan/30 flex flex-col gap-0.5">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-black text-neon-cyan/80 uppercase">{entry.topic}</span>
                  <span className="text-[7px] text-gray-600 font-mono">{new Date(entry.lastUpdated).toLocaleTimeString()}</span>
                </div>
                <p className="text-[8px] text-white/40 line-clamp-1">{entry.content}</p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-2 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Zap size={10} className="text-neon-cyan" />
          <span className="text-[8px] text-gray-500 uppercase">Charge Neurale</span>
        </div>
        <span className="text-[9px] font-mono text-neon-cyan">{(Math.random() * 10 + 5).toFixed(1)}%</span>
      </div>
    </div>
  );
};
