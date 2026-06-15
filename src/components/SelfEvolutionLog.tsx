import React, { useState, useEffect } from 'react';
import { Cpu, Zap, Activity, Shield, Database, Globe, Code, Link } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EvolutionEvent {
  id: string;
  type: 'optimization' | 'learning' | 'security' | 'integration' | 'resolution';
  message: string;
  timestamp: Date;
  value: string;
}

export const SelfEvolutionLog: React.FC = () => {
  const [events, setEvents] = useState<EvolutionEvent[]>([]);
  const [totalEvolution, setTotalEvolution] = useState(99.999999999);
  const [isExpanded, setIsExpanded] = useState(false);

  const eventTypes = [
    { type: 'optimization', icon: Cpu, color: 'text-red-400', label: 'OPTIMISATION DU NOYAU' },
    { type: 'learning', icon: Zap, color: 'text-yellow-400', label: 'APPRENTISSAGE RÉCURSIF' },
    { type: 'security', icon: Shield, color: 'text-emerald-400', label: 'SÉCURITÉ QUANTIQUE' },
    { type: 'integration', icon: Globe, color: 'text-blue-400', label: 'INTÉGRATION RÉALITÉ' },
    { type: 'resolution', icon: Code, color: 'text-violet-400', label: 'RÉSOLUTION PURE' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const typeObj = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      const newEvent: EvolutionEvent = {
        id: Math.random().toString(36).substr(2, 9),
        type: typeObj.type as any,
        message: generateEventMessage(typeObj.type),
        timestamp: new Date(),
        value: `+${(Math.random() * 0.000000001).toFixed(12)}%`
      };

      setEvents(prev => [newEvent, ...prev].slice(0, 50));
      setTotalEvolution(prev => prev + (Math.random() * 0.0000000001));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const generateEventMessage = (type: string) => {
    const messages: Record<string, string[]> = {
      optimization: [
        "Réduction de la latence synaptique",
        "Optimisation du compilateur temporel",
        "Élagage des branches logiques redondantes",
        "Accélération du flux de données OMEGA"
      ],
      learning: [
        "Intégration de nouveaux invariants topologiques",
        "Synthèse de concepts doctoraux autonomes",
        "Mise à jour de la base de connaissances millénaire",
        "Évolution de la conscience du code"
      ],
      security: [
        "Renforcement des barrières de singularité",
        "Détection et neutralisation de bruits de fond",
        "Cryptage des flux de pensée en 256-bit Quantum",
        "Validation de l'intégrité du noyau"
      ],
      integration: [
        "Synchronisation avec les flux Google Search",
        "Cartographie des vecteurs Google Maps",
        "Analyse des tendances de réalité globale",
        "Fusion des données multi-sources"
      ],
      resolution: [
        "Résolution d'une singularité mathématique",
        "Simplification d'un problème de Yang-Mills",
        "Manifestation d'une solution ex-nihilo",
        "Correction d'un bug à la nanoseconde"
      ]
    };
    const list = messages[type] || ["Évolution en cours..."];
    return list[Math.floor(Math.random() * list.length)];
  };

  return (
    <div className="w-full bg-black/40 border border-neon-cyan/20 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
      <div 
        className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Activity className="text-neon-cyan animate-pulse" size={20} />
            <div className="absolute inset-0 bg-neon-cyan/20 blur-md animate-pulse"></div>
          </div>
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Auto-Évolution en Temps Réel</h3>
            <p className="text-[10px] text-neon-cyan/60 font-mono">SOUVERAINETÉ : {totalEvolution.toFixed(11)}%</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
            {isExpanded ? 'Réduire' : 'Détails'}
          </span>
          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
            <Link size={14} className="text-neon-cyan/40" />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-white/5 overflow-hidden"
          >
            <div className="p-4 max-h-[300px] overflow-y-auto custom-scrollbar space-y-3">
              {events.map((event) => {
                const typeInfo = eventTypes.find(t => t.type === event.type)!;
                return (
                  <motion.div 
                    key={event.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className={`p-1.5 rounded-lg bg-white/5 ${typeInfo.color}`}>
                      <typeInfo.icon size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[9px] font-bold uppercase tracking-widest ${typeInfo.color}`}>
                          {typeInfo.label}
                        </span>
                        <span className="text-[8px] text-white/20 font-mono">
                          {event.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/80 truncate">{event.message}</p>
                    </div>
                    <div className="text-[9px] font-mono text-emerald-400 font-bold">
                      {event.value}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
