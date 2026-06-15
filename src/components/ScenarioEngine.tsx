
import React, { useState } from 'react';
import { Globe, Shield, Zap, AlertTriangle, TrendingUp, Activity, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  impact: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'climate_crisis',
    title: 'Crise Climatique Mondiale',
    description: 'Élévation rapide des températures, instabilité des écosystèmes et migrations massives.',
    icon: <Globe className="text-emerald-400" />,
    color: 'border-emerald-500/30 bg-emerald-500/5',
    impact: 'Critique (Ressources, Énergie, Survie)'
  },
  {
    id: 'geopolitical_stability',
    title: 'Stabilité Géopolitique',
    description: 'Tensions entre superpuissances, cyber-conflits et redéfinition des alliances mondiales.',
    icon: <Shield className="text-red-400" />,
    color: 'border-red-500/30 bg-red-500/5',
    impact: 'Majeur (Sécurité, Économie, Souveraineté)'
  },
  {
    id: 'tech_advancement',
    title: 'Avancée Technologique Majeure',
    description: 'Singularité IA, fusion nucléaire commerciale ou colonisation spatiale accélérée.',
    icon: <Zap className="text-neon-gold" />,
    color: 'border-neon-gold/30 bg-neon-gold/5',
    impact: 'Transformationnel (Évolution, Productivité, Paradigme)'
  },
  {
    id: 'economic_collapse',
    title: 'Effondrement Financier',
    description: 'Dévaluation monétaire globale, crise de la dette et transition vers des actifs numériques.',
    icon: <TrendingUp className="text-neon-violet rotate-180" />,
    color: 'border-neon-violet/30 bg-neon-violet/5',
    impact: 'Sévère (Marchés, Valeur, Échange)'
  }
];

interface ScenarioEngineProps {
  onSelectScenario: (scenario: Scenario) => void;
}

export const ScenarioEngine: React.FC<ScenarioEngineProps> = ({ onSelectScenario }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="p-4 space-y-6 bg-black/40 border border-white/10 rounded-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-black text-neon-cyan uppercase tracking-[3px] flex items-center gap-2">
          <Activity size={14} /> Simulateur de Scénarios
        </h3>
        <span className="text-[8px] text-neon-cyan/60 uppercase font-bold">Moteur de Projections OMEGA</span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {SCENARIOS.map((scenario) => (
          <motion.button
            key={scenario.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedId(scenario.id)}
            className={`p-4 border rounded-xl text-left transition-all relative overflow-hidden group ${
              selectedId === scenario.id ? `border-neon-cyan ring-1 ring-neon-cyan/50 ${scenario.color}` : `border-white/10 hover:border-white/20 bg-white/5`
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-2 bg-black/40 rounded-lg border border-white/5">
                {scenario.icon}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-black text-white uppercase tracking-wider">{scenario.title}</span>
                  <span className="text-[8px] text-gray-500 font-mono">{scenario.impact}</span>
                </div>
                <p className="text-[10px] text-white/40 leading-relaxed">{scenario.description}</p>
              </div>
            </div>
            {selectedId === scenario.id && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 pt-4 border-t border-white/10 flex justify-end"
              >
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectScenario(scenario);
                  }}
                  className="flex items-center gap-2 px-4 py-1.5 bg-neon-cyan text-black text-[10px] font-black uppercase rounded-full hover:bg-white transition-colors"
                >
                  Lancer Analyse <Send size={12} />
                </button>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      <div className="pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle size={12} className="text-neon-gold" />
          <span className="text-[8px] text-gray-500 uppercase">Attention: Projections Probabilistes</span>
        </div>
        <span className="text-[9px] font-mono text-neon-cyan">PRÉCISION: 99.98%</span>
      </div>
    </div>
  );
};
