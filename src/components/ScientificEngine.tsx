import React, { useMemo } from 'react';
import * as math from 'mathjs';
import { Calculator, Percent, TrendingUp, Hash, AlertCircle, ChevronRight } from 'lucide-react';

interface ScientificEngineProps {
  expression?: string | string[];
  type: 'calculation' | 'financial' | 'statistical';
  data?: any;
  precision?: number;
}

export function ScientificEngine({ expression, type, data, precision = 16 }: ScientificEngineProps) {
  const results = useMemo(() => {
    try {
      if (type === 'calculation' && expression) {
        const exprs = Array.isArray(expression) ? expression : [expression];
        return exprs.map(expr => {
          try {
            const evaluated = math.evaluate(expr);
            return {
              expr,
              value: math.format(evaluated, { precision }),
              status: 'success'
            };
          } catch (e) {
            return { expr, status: 'error', message: (e as any).message };
          }
        });
      }
      
      if (type === 'financial' && data) {
        const { principal, rate, time, n = 1 } = data;
        const amount = principal * Math.pow(1 + (rate / n), n * time);
        return [{
          value: math.format(amount, { precision, notation: 'fixed' }),
          details: `Principal: ${principal}, Rate: ${rate*100}%, Time: ${time}y`,
          status: 'success'
        }];
      }

      if (type === 'statistical' && Array.isArray(data)) {
        const mean = math.mean(data);
        const median = math.median(data);
        const std = math.std(data);
        const variance = math.variance(data);
        return [{
          value: `Mean: ${math.format(mean, { precision })}`,
          stats: { mean, median, std, variance },
          status: 'success'
        }];
      }

      return [];
    } catch (e) {
      return [{ status: 'error', message: (e as any).message }];
    }
  }, [expression, type, data, precision]);

  const hasError = results.some(r => r.status === 'error');

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-cyan/10 rounded-lg border border-neon-cyan/20">
            {type === 'calculation' && <Calculator className="text-neon-cyan" size={18} />}
            {type === 'financial' && <TrendingUp className="text-green-400" size={18} />}
            {type === 'statistical' && <Hash className="text-purple-400" size={18} />}
          </div>
          <div>
            <h3 className="text-xs font-bold text-white/90 uppercase tracking-[0.2em]">
              {type === 'calculation' ? 'MOTEUR DE CALCUL SCIENTIFIQUE' : 
               type === 'financial' ? 'ANALYSE FINANCIÈRE DE PRÉCISION' : 
               'MOTEUR STATISTIQUE OMEGA'}
            </h3>
            <p className="text-[10px] text-omega-muted font-mono uppercase">Full Precision Mode</p>
          </div>
        </div>
        <div className="px-2 py-1 bg-white/5 rounded border border-white/10 text-[10px] font-mono text-white/50">
          OMEGA CORE V3.0
        </div>
      </div>

      <div className="space-y-4">
        {results.map((result, idx) => (
          <div key={idx} className="space-y-2">
            {result.expr && (
              <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 uppercase ml-1">
                <ChevronRight size={10} />
                <span>Expression {idx + 1}</span>
              </div>
            )}
            
            {result.status === 'error' ? (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-center gap-3 text-red-400 font-mono text-xs">
                <AlertCircle size={14} />
                <span>[ERREUR: {result.message}]</span>
              </div>
            ) : (
              <div className="bg-black/40 rounded-xl border border-white/5 overflow-hidden">
                {result.expr && (
                  <div className="px-4 py-2 border-b border-white/5 bg-white/5 font-mono text-xs text-omega-accent">
                    {result.expr}
                  </div>
                )}
                <div className="p-4 flex flex-col items-center justify-center relative">
                  <div className="text-2xl font-bold text-white tracking-tighter font-mono break-all text-center">
                    {result.value}
                  </div>
                  {result.stats && (
                    <div className="grid grid-cols-2 gap-2 w-full mt-4">
                      {Object.entries(result.stats).map(([key, val]) => (
                        <div key={key} className="bg-white/5 p-2 rounded border border-white/10 flex justify-between items-center">
                          <span className="text-[9px] font-mono text-white/30 uppercase">{key}</span>
                          <span className="text-xs font-mono text-white/80">{math.format(val as number, { precision: 8 })}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {result.details && (
                    <div className="mt-2 text-[9px] font-mono text-omega-muted italic">
                      {result.details}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
        <div className="flex gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
          <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan/20" />
        </div>
        <span className="text-[9px] font-mono text-white/10 uppercase tracking-widest">Axiom Zero Grounding Active</span>
      </div>
    </div>
  );
}
