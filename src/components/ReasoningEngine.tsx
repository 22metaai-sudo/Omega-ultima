import React from 'react';
import { Brain, ArrowRight, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface Step {
  label: string;
  status: 'complete' | 'active' | 'pending' | 'error';
  details?: string;
}

interface ReasoningEngineProps {
  steps: Step[];
  conclusion?: string;
  confidence?: number;
}

export function ReasoningEngine({ steps, conclusion, confidence = 0.98 }: ReasoningEngineProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/20">
            <Brain className="text-purple-400" size={18} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white/90 uppercase tracking-[0.2em]">MOTEUR DE RAISONNEMENT LOGIQUE</h3>
            <p className="text-[10px] text-omega-muted font-mono uppercase">Analyse Inférentielle Active</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-white/40 uppercase">Confiance:</span>
          <span className="text-xs font-mono text-purple-400">{(confidence * 100).toFixed(1)}%</span>
        </div>
      </div>

      <div className="space-y-3">
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`flex items-start gap-4 p-3 rounded-lg border ${
              step.status === 'complete' ? 'bg-green-500/5 border-green-500/20' :
              step.status === 'active' ? 'bg-purple-500/10 border-purple-500/40 animate-pulse' :
              'bg-white/5 border-white/10 opacity-50'
            }`}
          >
            <div className="mt-0.5">
              {step.status === 'complete' && <CheckCircle2 size={14} className="text-green-400" />}
              {step.status === 'active' && <HelpCircle size={14} className="text-purple-400" />}
              {step.status === 'error' && <AlertCircle size={14} className="text-red-400" />}
              {step.status === 'pending' && <div className="w-3.5 h-3.5 rounded-full border border-white/20" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${step.status === 'active' ? 'text-white' : 'text-white/70'}`}>
                  {step.label}
                </span>
                <span className="text-[9px] font-mono text-white/20 uppercase">Étape {idx + 1}</span>
              </div>
              {step.details && (
                <p className="text-[10px] text-omega-muted mt-1 leading-relaxed">
                  {step.details}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {conclusion && (
        <div className="mt-6 p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
          <div className="flex items-center gap-2 mb-2">
            <ArrowRight size={12} className="text-purple-400" />
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">Conclusion Logique</span>
          </div>
          <p className="text-xs text-white/90 leading-relaxed font-medium">
            {conclusion}
          </p>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
        <div className="flex gap-2">
          <div className="w-1 h-1 rounded-full bg-purple-400 animate-ping" />
          <div className="w-1 h-1 rounded-full bg-purple-400/50" />
        </div>
        <span className="text-[9px] font-mono text-white/10 uppercase tracking-widest">LogicEngine v4.2 - Axiom Zero</span>
      </div>
    </div>
  );
}
