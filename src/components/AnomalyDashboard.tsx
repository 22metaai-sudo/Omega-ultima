import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, TrendingUp, TrendingDown, Zap, Clock, BarChart3, ShieldAlert, Activity } from 'lucide-react';
import { AnomalyService, AnomalyAlert } from '../services/anomalyService';

export function AnomalyDashboard() {
  const [alerts, setAlerts] = useState<AnomalyAlert[]>([]);

  useEffect(() => {
    setAlerts(AnomalyService.getAlerts());
    const handleAlert = (e: any) => {
      setAlerts(prev => [...e.detail, ...prev].slice(0, 50));
    };
    window.addEventListener('omega-anomaly-alert', handleAlert);
    return () => window.removeEventListener('omega-anomaly-alert', handleAlert);
  }, []);

  return (
    <div className="bg-black/80 border border-neon-violet/30 rounded-xl p-4 h-full flex flex-col gap-4 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <ShieldAlert className="text-neon-violet" size={18} />
          <h2 className="text-sm font-black uppercase tracking-widest text-white">DÉTECTION D'ANOMALIES PRÉDICTIVE</h2>
        </div>
        <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-neon-violet/10 border border-neon-violet/30">
          <Activity className="text-neon-violet animate-pulse" size={12} />
          <span className="text-[9px] font-mono text-neon-violet">ANALYSE LIVE</span>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 space-y-3">
        {alerts.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-white/20 gap-2">
            <BarChart3 size={32} />
            <span className="text-[10px] font-mono uppercase tracking-widest">Aucune Anomalie Détectée</span>
          </div>
        )}
        {alerts.map(alert => (
          <motion.div 
            key={alert.id}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`p-3 rounded-lg border flex flex-col gap-2 relative overflow-hidden group ${
              alert.probability > 0.8 ? 'bg-red-500/10 border-red-500/30' : 'bg-neon-violet/5 border-neon-violet/20'
            }`}
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-transparent to-white/5 -rotate-45 translate-x-8 -translate-y-8" />
            
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className={`p-1 rounded ${alert.probability > 0.8 ? 'bg-red-500/20 text-red-400' : 'bg-neon-violet/20 text-neon-violet'}`}>
                  <AlertCircle size={14} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white">{alert.type}</span>
              </div>
              <div className="text-[9px] font-mono text-white/40">{new Date(alert.timestamp).toLocaleTimeString()}</div>
            </div>

            <p className="text-[10px] text-white/80 leading-relaxed font-medium">
              {alert.description}
            </p>

            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] text-white/30 uppercase">Probabilité</span>
                <div className="flex items-center gap-2">
                  <div className="flex-grow h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${alert.probability * 100}%` }}
                      className={`h-full ${alert.probability > 0.8 ? 'bg-red-500' : 'bg-neon-violet'}`}
                    />
                  </div>
                  <span className={`text-[10px] font-mono font-bold ${alert.probability > 0.8 ? 'text-red-400' : 'text-neon-violet'}`}>
                    {(alert.probability * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] text-white/30 uppercase">Horizon Temporel</span>
                <div className="flex items-center gap-1 text-neon-gold">
                  <Clock size={10} />
                  <span className="text-[9px] font-mono font-bold">{alert.timeframe}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-1 pt-2 border-t border-white/5">
              <span className="text-[8px] text-white/30 uppercase">Déviation de Base</span>
              <div className="flex items-center gap-1">
                {alert.deviation > 0 ? <TrendingUp size={10} className="text-red-400" /> : <TrendingDown size={10} className="text-green-400" />}
                <span className="text-[9px] font-mono text-white/60">{(alert.deviation * 100).toFixed(2)}%</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto pt-2 border-t border-white/10">
        <div className="flex items-center justify-between text-[8px] text-white/30 uppercase tracking-widest">
          <span>Moteur de Prédiction</span>
          <span className="text-neon-violet">V.4.2-SIGMA</span>
        </div>
      </div>
    </div>
  );
}
