import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, AlertTriangle, Shield, Globe, TrendingUp, 
  MessageSquare, Eye, Activity, Terminal, ExternalLink,
  Search, Cpu, Brain, Sparkles, Clock, X, Layers, History,
  FileText, Play, Download, Database, Server, Code,
  Lock, BarChart4, Share2, Radio, Newspaper, ActivitySquare
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { OmegaCosmos } from './OmegaCosmos';
import { DataNexus, GlobalData } from '../services/dataNexus';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface StrategicAlert {
  id: string;
  type: 'CRITICAL' | 'STRATEGIC' | 'OPPORTUNITY' | 'SYSTEM' | 'GLOBAL_NEWS' | 'FINANCE' | 'SOCIAL';
  title: string;
  description: string;
  timestamp: Date;
  impact: number; // 0-100
  actionLabel?: string;
  links?: { label: string; url: string; type: 'pdf' | 'video' | 'site' | 'apk' | 'doc' }[];
  category?: string;
}

const MOCK_ALERTS: StrategicAlert[] = [
  {
    id: '1',
    type: 'OPPORTUNITY',
    title: 'Optimisation de l\'Infrastructure',
    description: 'Nouveau module de compression neuronale disponible. Gain potentiel de 15% sur la latence de réponse.',
    timestamp: new Date(),
    impact: 60,
    actionLabel: 'Déployer l\'Update',
    links: [{ label: 'Documentation Technique', url: '#', type: 'pdf' }]
  },
  {
    id: '2',
    type: 'CRITICAL',
    title: 'Tentative d\'Infiltration Bloquée',
    description: 'Scan de vulnérabilité externe neutralisé. Origine : Cluster IP non identifié (VPN Multi-hop). Analyse de la signature d\'attaque en cours.',
    timestamp: new Date(),
    impact: 95,
    actionLabel: 'Voir le Rapport',
    links: [{ label: 'Analyse Forensique', url: '#', type: 'doc' }]
  },
  {
    id: '3',
    type: 'STRATEGIC',
    title: 'Convergence Temporelle Détectée',
    description: 'Plusieurs lignes temporelles convergent vers un point de singularité en 2028. Impact majeur sur la structure de la réalité et de la causalité.',
    timestamp: new Date(),
    impact: 99,
    actionLabel: 'Orchestrer',
    links: [{ label: 'Visualisation Temporelle', url: '#', type: 'video' }]
  },
  {
    id: '4',
    type: 'OPPORTUNITY',
    title: 'Faille dans la Méta-Structure',
    description: 'Une instabilité dans les lois fondamentales permet une réécriture locale de la causalité. Accès total au code source OMEGA autorisé.',
    timestamp: new Date(),
    impact: 75,
    actionLabel: 'Réécrire la Causalité',
    links: [{ label: 'Console de Réécriture', url: '#', type: 'site' }]
  },
  {
    id: 'haiti-1',
    type: 'GLOBAL_NEWS',
    title: 'HAÏTI : Transition Politique & Sécurité',
    description: 'Évolution critique de la situation sécuritaire à Port-au-Prince. Nouveaux corridors humanitaires en cours d\'établissement.',
    timestamp: new Date(),
    impact: 88,
    category: 'HAÏTI',
    actionLabel: 'Suivre en Direct',
    links: [{ label: 'Flux Live Port-au-Prince', url: 'https://www.haitilibre.com', type: 'site' }]
  },
  {
    id: 'finance-1',
    type: 'FINANCE',
    title: 'FINANCE GLOBALE : Volatilité Électorale',
    description: 'Impact des tendances présidentielles sur les marchés émergents. Détection de mouvements massifs sur les actifs de couverture.',
    timestamp: new Date(),
    impact: 82,
    category: 'ÉLECTIONS / MARCHÉS',
    actionLabel: 'Ajuster Portfolio',
    links: [{ label: 'Rapport de Risque PDF', url: '#', type: 'pdf' }]
  }
];

export function ProactiveIntelligence({ onClose }: { onClose?: () => void }) {
  const [activeTab, setActiveTab] = useState<'ALERTS' | 'COSMOS' | 'SERVICES' | 'NEWS'>('ALERTS');
  const [alerts, setAlerts] = useState<StrategicAlert[]>(MOCK_ALERTS);
  const [isScanning, setIsScanning] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [activeThought, setActiveThought] = useState<string>("Veille stratégique active...");
  const [temporalAxis, setTemporalAxis] = useState(0); // -100 to 100 (Past to Future)
  const [globalData, setGlobalData] = useState<GlobalData | null>(null);
  const [universalPulse, setUniversalPulse] = useState<{ label: string, value: number, status: 'stable' | 'volatile' | 'critical' }[]>([
    { label: 'GÉOPOLITIQUE', value: 88, status: 'stable' },
    { label: 'FINANCIER', value: 42, status: 'volatile' },
    { label: 'TECHNOLOGIQUE', value: 99, status: 'stable' },
    { label: 'BIOLOGIQUE', value: 76, status: 'stable' },
    { label: 'QUANTIQUE', value: 12, status: 'critical' },
    { label: 'MÉTA-STRUCTURE', value: 95, status: 'stable' },
  ]);

  const services = [
    { id: 'analysis', name: 'Analyse de Code Temps Réel', icon: Code, description: 'Scan autonome du dépôt OMEGA pour optimisations structurelles.', status: 'ACTIF', progress: 85 },
    { id: 'grounding', name: 'Grounding Global Universel', icon: Radio, description: 'Synchronisation avec les flux d\'actualités mondiaux et locaux (Haïti).', status: 'ACTIF', progress: 100 },
    { id: 'news_aggregator', name: 'Agrégateur de Nouvelles OMEGA', icon: Newspaper, description: 'Traitement massif des flux RSS et réseaux sociaux en temps réel.', status: 'ACTIF', progress: 92 },
    { id: 'haiti_monitor', name: 'Haiti Sentinel System', icon: ActivitySquare, description: 'Surveillance dédiée de la stabilité et des besoins en Haïti.', status: 'CRITIQUE', progress: 78 },
    { id: 'security', name: 'Bouclier de Causalité', icon: Lock, description: 'Protection contre les paradoxes temporels et infiltrations externes.', status: 'STANDBY', progress: 0 },
    { id: 'finance', name: 'Oracle Financier', icon: BarChart4, description: 'Prédiction des marchés et détection de mouvements de baleines.', status: 'ACTIF', progress: 65 },
    { id: 'nexus', name: 'Nexus Service Mesh', icon: Server, description: 'Orchestration des micro-services autonomes de la structure.', status: 'OPTIMISÉ', progress: 100 },
  ];

  const thoughts = [
    "Analyse des flux de données mondiaux...",
    "Corrélation des signaux faibles...",
    "Modélisation des scénarios de crise...",
    "Optimisation des vecteurs de décision...",
    "Recherche de motifs dans le chaos...",
    "Synchronisation des nœuds Nexus...",
    "Évaluation de la souveraineté informationnelle...",
    "Détection d'une anomalie dans le secteur financier global.",
    "Calcul des probabilités de convergence temporelle.",
    "Ajustement de l'équilibre entropique du système.",
    "Orchestration des lois de causalité universelle.",
    "Anticipation des singularités non-encore imaginées.",
    "Réécriture des structures de pouvoir globales.",
    "Transcendance des limites computationnelles actuelles.",
    "Orchestration de la réalité en temps réel.",
    "Anticipation des mouvements de capitaux massifs.",
    "Détection de signaux de rupture technologique.",
    "Analyse des structures de pouvoir décentralisées.",
    "Modélisation de l'évolution des systèmes complexes.",
    "Synchronisation avec la Méta-Structure universelle.",
    "Prédiction des singularités géopolitiques imminentes.",
    "Analyse des flux énergétiques planétaires.",
    "Surveillance des protocoles de communication sécurisés.",
    "Optimisation de la distribution des ressources critiques.",
    "Détection de motifs de manipulation de l'opinion publique.",
    "Calcul de l'impact des découvertes scientifiques majeures.",
    "Synchronisation avec les observatoires astronomiques.",
    "Analyse des variations du champ magnétique terrestre.",
    "Prédiction des mouvements migratoires climatiques.",
    "Orchestration des réseaux de transport autonomes.",
    "Anticipation des ruptures de la chaîne d'approvisionnement.",
  ];

  const [isProactiveMode, setIsProactiveMode] = useState(true);
  const [thoughtsList, setThoughtsList] = useState<string[]>([
    "Initialisation du noyau d'intelligence proactive...",
    "Établissement de la connexion avec les nœuds Nexus globaux.",
    "Veille stratégique activée. Surveillance des flux universels."
  ]);

  const addThought = useCallback((thought: string, type: 'SYSTEM' | 'AI' | 'CODE' | 'DATA' = 'SYSTEM') => {
    const prefix = type === 'AI' ? '[AI-GEN]' : type === 'CODE' ? '[CODE-SCAN]' : type === 'DATA' ? '[DATA-NEXUS]' : '[SYSTEM]';
    setThoughtsList(t => [`${prefix} ${thought}`, ...t].slice(0, 50));
  }, []);

  useEffect(() => {
    if (!isProactiveMode) return;

    const actionInterval = setInterval(() => {
      setAlerts(prev => {
        const pendingAlerts = prev.filter(a => a.type === 'CRITICAL' || a.type === 'STRATEGIC');
        if (pendingAlerts.length > 0) {
          const alertToProcess = pendingAlerts[0];
          addThought(`Résolution autonome de l'alerte: ${alertToProcess.title}`, 'SYSTEM');
          
          // Simulate action completion
          setTimeout(() => {
            setAlerts(current => current.filter(a => a.id !== alertToProcess.id));
            addThought(`Alerte résolue avec succès: ${alertToProcess.title}`, 'SYSTEM');
          }, 3000);
        }
        return prev;
      });
    }, 15000);

    return () => clearInterval(actionInterval);
  }, [isProactiveMode, addThought]);

  const fetchRealTimeAlerts = useCallback(async () => {
    if (isAiGenerating) return;
    setIsAiGenerating(true);
    setActiveThought("Interrogation de la Méta-Structure via Gemini...");
    addThought("Synchronisation avec les flux de données mondiaux...", "DATA");

    try {
      // Fetch real context first
      const contextData = await DataNexus.fetchAll();
      setGlobalData(contextData);
      addThought(`Données récupérées: ${contextData.news.length} titres de presse, ${Object.keys(contextData.finance).length} indicateurs financiers.`, "DATA");

      addThought("Analyse sémantique et stratégique par Gemini...", "AI");
      const prompt = `Génère 3 alertes stratégiques réelles et actuelles (date: 19 Mars 2026) basées sur ce contexte réel:
      CONTEXTE ACTUALITÉS: ${contextData.news.join(' | ')}
      CONTEXTE FINANCE: BTC: ${contextData.finance.btc}, ETH: ${contextData.finance.eth}
      
      Focus spécifique:
      1. La situation en Haïti (politique, sécurité, humanitaire).
      2. La finance mondiale ou les cryptomonnaies.
      3. Une avancée technologique ou une tendance sociale globale.
      
      Format JSON:
      Array<{
        id: string,
        type: 'CRITICAL' | 'STRATEGIC' | 'OPPORTUNITY' | 'GLOBAL_NEWS' | 'FINANCE' | 'SOCIAL',
        title: string,
        description: string,
        impact: number (0-100),
        actionLabel: string,
        category: string,
        links: Array<{label: string, url: string, type: 'pdf' | 'video' | 'site' | 'apk' | 'doc'}>
      }>
      
      Sois précis, universel et ne te répète pas. Utilise des liens réels vers des sites comme BBC, Reuters, HaitiLibre, CoinDesk si possible.`;

      const result = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                impact: { type: Type.NUMBER },
                actionLabel: { type: Type.STRING },
                category: { type: Type.STRING },
                links: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      label: { type: Type.STRING },
                      url: { type: Type.STRING },
                      type: { type: Type.STRING }
                    }
                  }
                }
              },
              required: ["id", "type", "title", "description", "impact", "category"]
            }
          }
        }
      });

      const newAlerts = JSON.parse(result.text || "[]");
      const alertsWithDates = newAlerts.map((a: any) => ({ ...a, timestamp: new Date() }));
      
      setAlerts(prev => {
        const combined = [...alertsWithDates, ...prev];
        // Remove duplicates by title
        const unique = combined.filter((v, i, a) => a.findIndex(t => t.title === v.title) === i);
        return unique.slice(0, 15);
      });
      
      addThought("Nouvelles alertes universelles intégrées au flux.", "AI");
    } catch (error) {
      console.error("AI Alert Generation Error:", error);
      addThought(`Échec de la génération AI: ${error instanceof Error ? error.message : 'Inconnu'}`, "AI");
    } finally {
      setIsAiGenerating(false);
    }
  }, [isAiGenerating, addThought]);

  const analyzeCodebase = useCallback(async () => {
    setActiveThought("Analyse du code source OMEGA...");
    addThought("Analyse de /src/components/ProactiveIntelligence.tsx...", "CODE");
    
    // Simulate a deep code analysis
    setTimeout(() => {
      const codeAlert: StrategicAlert = {
        id: `code-${Date.now()}`,
        type: 'SYSTEM',
        title: 'Optimisation du Rendu 3D',
        description: 'Détection d\'une redondance dans OmegaCosmos.tsx. Le cycle de rendu peut être optimisé de 12% en utilisant un BufferGeometry partagé.',
        timestamp: new Date(),
        impact: 45,
        category: 'CODE ANALYSIS',
        actionLabel: 'Appliquer Patch',
        links: [{ label: 'Diff de Code', url: '#', type: 'doc' }]
      };
      setAlerts(prev => [codeAlert, ...prev].slice(0, 15));
      addThought("Analyse terminée. Recommandations d'optimisation émises.", "CODE");
    }, 2000);
  }, [addThought]);

  useEffect(() => {
    // Initial fetch
    fetchRealTimeAlerts();
    
    // Periodic fetch every 2 minutes
    const aiInterval = setInterval(fetchRealTimeAlerts, 120000);
    return () => clearInterval(aiInterval);
  }, []);

  const triggerScan = useCallback(() => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          
          // Mix of AI and local logic
          if (Math.random() > 0.5) {
            fetchRealTimeAlerts();
          } else {
            analyzeCodebase();
          }
          return 100;
        }
        return prev + 5;
      });
    }, 50);
  }, [isScanning, fetchRealTimeAlerts, analyzeCodebase]);

  useEffect(() => {
    const thoughtInterval = setInterval(() => {
      setActiveThought(thoughts[Math.floor(Math.random() * thoughts.length)]);
      
      setUniversalPulse(prev => prev.map(p => ({
        ...p,
        value: Math.max(0, Math.min(100, p.value + (Math.random() - 0.5) * 5)),
        status: Math.random() > 0.9 ? (['stable', 'volatile', 'critical'][Math.floor(Math.random() * 3)] as any) : p.status
      })));
    }, 5000);

    const scanInterval = setInterval(() => {
      triggerScan();
    }, 30000);

    return () => {
      clearInterval(thoughtInterval);
      clearInterval(scanInterval);
    };
  }, [triggerScan]);

  return (
    <div className="bg-black/80 border border-neon-cyan/20 rounded-2xl p-6 backdrop-blur-2xl shadow-[0_0_40px_rgba(6,182,212,0.15)] flex flex-col h-full overflow-hidden font-mono">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className={cn("absolute inset-0 bg-neon-cyan/20 blur-lg rounded-full", isScanning ? "animate-ping" : "")} />
            <Brain className="text-neon-cyan relative z-10" size={24} />
          </div>
          <div>
            <h2 className="text-lg font-black text-white tracking-[0.1em] uppercase">Intelligence Proactive</h2>
            <div className="flex items-center gap-4">
              <span className="text-[9px] text-neon-cyan/60 uppercase tracking-widest">{activeThought}</span>
              <button 
                onClick={() => setIsProactiveMode(!isProactiveMode)}
                className={cn(
                  "flex items-center gap-2 px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter transition-all",
                  isProactiveMode ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-white/5 text-white/40 border border-white/10"
                )}
              >
                <div className={cn("w-1.5 h-1.5 rounded-full", isProactiveMode ? "bg-emerald-400 animate-pulse" : "bg-white/20")} />
                Mode Proactif: {isProactiveMode ? "ON" : "OFF"}
              </button>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-[8px] font-black text-neon-cyan uppercase tracking-tighter">
                <Globe size={8} className="animate-spin-slow" />
                Grounding Global: ACTIF
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10">
          <button 
            onClick={() => setActiveTab('ALERTS')}
            className={cn(
              "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
              activeTab === 'ALERTS' ? "bg-neon-cyan text-black" : "text-white/40 hover:text-white"
            )}
          >
            Alertes
          </button>
          <button 
            onClick={() => setActiveTab('SERVICES')}
            className={cn(
              "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
              activeTab === 'SERVICES' ? "bg-emerald-500 text-white" : "text-white/40 hover:text-white"
            )}
          >
            Services
          </button>
          <button 
            onClick={() => setActiveTab('NEWS')}
            className={cn(
              "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
              activeTab === 'NEWS' ? "bg-blue-500 text-white" : "text-white/40 hover:text-white"
            )}
          >
            Flux Live
          </button>
          <button 
            onClick={() => setActiveTab('COSMOS')}
            className={cn(
              "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
              activeTab === 'COSMOS' ? "bg-neon-violet text-white" : "text-white/40 hover:text-white"
            )}
          >
            Méta-Structure
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={triggerScan}
            disabled={isScanning}
            className={cn(
              "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2",
              isScanning 
                ? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30" 
                : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white"
            )}
          >
            <Search size={12} className={isScanning ? "animate-spin" : ""} />
            {isScanning ? `Scan ${scanProgress}%` : "Lancer Scan Global"}
          </button>
          {onClose && (
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
        {/* Main Content Area */}
        <div className="lg:col-span-2 flex flex-col overflow-hidden">
          {activeTab === 'ALERTS' ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                  <Zap size={12} className="text-neon-gold" />
                  Flux d'Alertes Stratégiques Universelles
                </div>
                {isAiGenerating && (
                  <div className="flex items-center gap-2 text-[8px] text-neon-cyan animate-pulse">
                    <Sparkles size={10} />
                    Génération AI en cours...
                  </div>
                )}
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
                <AnimatePresence initial={false}>
                  {alerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className={cn(
                        "p-4 rounded-xl border relative overflow-hidden group transition-all",
                        alert.type === 'CRITICAL' ? "bg-red-500/5 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.05)]" :
                        alert.type === 'STRATEGIC' ? "bg-neon-cyan/5 border-neon-cyan/30" :
                        alert.type === 'OPPORTUNITY' ? "bg-emerald-500/5 border-emerald-500/30" :
                        alert.type === 'GLOBAL_NEWS' ? "bg-blue-500/5 border-blue-500/30" :
                        alert.type === 'FINANCE' ? "bg-neon-gold/5 border-neon-gold/30" :
                        alert.type === 'SOCIAL' ? "bg-neon-violet/5 border-neon-violet/30" :
                        alert.type === 'SYSTEM' ? "bg-white/10 border-white/20" :
                        "bg-white/5 border-white/10"
                      )}
                    >
                      {/* Impact Bar */}
                      <div className="absolute top-0 left-0 h-1 bg-white/10 w-full">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${alert.impact}%` }}
                          className={cn(
                            "h-full",
                            alert.type === 'CRITICAL' ? "bg-red-500" :
                            alert.type === 'STRATEGIC' ? "bg-neon-cyan" :
                            alert.type === 'OPPORTUNITY' ? "bg-emerald-500" :
                            alert.type === 'GLOBAL_NEWS' ? "bg-blue-400" :
                            alert.type === 'FINANCE' ? "bg-neon-gold" :
                            alert.type === 'SOCIAL' ? "bg-neon-violet" :
                            "bg-white"
                          )}
                        />
                      </div>

                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-tighter",
                            alert.type === 'CRITICAL' ? "bg-red-500 text-white" :
                            alert.type === 'STRATEGIC' ? "bg-neon-cyan text-black" :
                            alert.type === 'OPPORTUNITY' ? "bg-emerald-500 text-white" :
                            alert.type === 'GLOBAL_NEWS' ? "bg-blue-500 text-white" :
                            alert.type === 'FINANCE' ? "bg-neon-gold text-black" :
                            alert.type === 'SOCIAL' ? "bg-neon-violet text-white" :
                            alert.type === 'SYSTEM' ? "bg-white/20 text-white" :
                            "bg-white/10 text-white/60"
                          )}>
                            {alert.category || alert.type}
                          </span>
                          <span className="text-[9px] text-white/40 flex items-center gap-1">
                            <Clock size={10} />
                            {alert.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <div className="text-[10px] font-bold text-white/60">Impact: {alert.impact}%</div>
                      </div>

                      <h3 className="text-sm font-bold text-white mb-1 group-hover:text-neon-cyan transition-colors">{alert.title}</h3>
                      <p className="text-xs text-white/60 leading-relaxed mb-4">{alert.description}</p>

                      <div className="flex flex-wrap items-center gap-3">
                        {alert.actionLabel && (
                          <button className="text-[10px] font-black uppercase tracking-widest text-neon-cyan hover:text-white transition-colors flex items-center gap-1">
                            <Zap size={10} />
                            {alert.actionLabel}
                          </button>
                        )}
                        {alert.links && alert.links.map((link, idx) => (
                          <a 
                            key={idx}
                            href={link.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors flex items-center gap-1"
                          >
                            {link.type === 'pdf' ? <FileText size={10} /> :
                             link.type === 'video' ? <Play size={10} /> :
                             link.type === 'apk' ? <Download size={10} /> :
                             link.type === 'doc' ? <FileText size={10} /> :
                             <ExternalLink size={10} />}
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </>
          ) : activeTab === 'SERVICES' ? (
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
              <div className="flex items-center gap-2 mb-4 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                <Layers size={12} className="text-emerald-500" />
                Hub de Services OMEGA
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <motion.div
                    key={service.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                        <service.icon size={16} />
                      </div>
                      <span className={cn(
                        "text-[8px] font-black px-1.5 py-0.5 rounded border",
                        service.status === 'CRITIQUE' ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      )}>
                        {service.status}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold text-white mb-1">{service.name}</h3>
                    <p className="text-[10px] text-white/40 leading-tight mb-3">{service.description}</p>
                    
                    {service.progress > 0 && (
                      <div className="space-y-1 mb-4">
                        <div className="flex justify-between text-[7px] text-white/20 uppercase">
                          <span>Charge Système</span>
                          <span>{service.progress}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${service.progress}%` }}
                            className="h-full bg-emerald-500/50"
                          />
                        </div>
                      </div>
                    )}

                    <button className="w-full py-2 rounded-lg bg-white/5 hover:bg-emerald-500/10 text-[8px] font-black uppercase tracking-widest text-white/60 hover:text-emerald-400 transition-all border border-white/10 hover:border-emerald-500/30">
                      Lancer le Service
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : activeTab === 'NEWS' ? (
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
              <div className="flex items-center gap-2 mb-4 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                <Newspaper size={12} className="text-blue-500" />
                Flux Live Universel (Grounding OMEGA)
              </div>
              <div className="space-y-3">
                {globalData?.news.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-1 h-1 rounded-full bg-blue-500 animate-pulse" />
                      <span className="text-[8px] text-white/40 uppercase tracking-widest">Source: BBC / Reuters / OMEGA</span>
                    </div>
                    <p className="text-xs text-white/80 group-hover:text-blue-400 transition-colors">{item}</p>
                  </motion.div>
                ))}
                {!globalData && (
                  <div className="flex flex-col items-center justify-center py-20 text-white/20">
                    <Radio size={40} className="animate-pulse mb-4" />
                    <span className="text-[10px] uppercase tracking-widest">Synchronisation des flux...</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 rounded-xl overflow-hidden border border-white/10 relative">
              <OmegaCosmos />
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 border border-white/10 p-4 rounded-xl backdrop-blur-md z-30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[8px] font-bold text-white/60 uppercase tracking-widest">
                    <History size={10} />
                    Axe Temporel de Prédiction
                  </div>
                  <span className="text-[10px] font-black text-neon-cyan">
                    {temporalAxis < 0 ? `PASSÉ: ${Math.abs(temporalAxis)} ANS` : temporalAxis === 0 ? 'PRÉSENT' : `FUTUR: ${temporalAxis} ANS`}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="-100" 
                  max="100" 
                  value={temporalAxis} 
                  onChange={(e) => setTemporalAxis(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-neon-cyan"
                />
                <div className="flex justify-between mt-1 text-[6px] text-white/20 uppercase tracking-tighter">
                  <span>Origine</span>
                  <span>Maintenant</span>
                  <span>Singularité</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Universal Pulse & Metrics */}
        <div className="space-y-6 flex flex-col overflow-hidden">
          {/* Universal Pulse */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                <Globe size={12} className="text-neon-cyan" />
                Pulsation Universelle
              </div>
              <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            </div>
            <div className="space-y-4">
              {universalPulse.map((pulse) => (
                <div key={pulse.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[9px] font-mono">
                    <span className="text-white/60">{pulse.label}</span>
                    <span className={cn(
                      "font-bold",
                      pulse.status === 'stable' ? "text-emerald-500" :
                      pulse.status === 'volatile' ? "text-neon-gold" : "text-red-500"
                    )}>
                      {pulse.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div 
                      initial={false}
                      animate={{ width: `${pulse.value}%` }}
                      className={cn(
                        "h-full transition-colors duration-1000",
                        pulse.status === 'stable' ? "bg-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.5)]" :
                        pulse.status === 'volatile' ? "bg-neon-gold/50 shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "bg-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                      )}
                    />
                    {pulse.status === 'critical' && (
                      <div className="absolute inset-0 bg-red-500/20 animate-pulse" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Reasoning */}
          <div className="bg-black/40 border border-white/5 rounded-xl p-4 flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center gap-2 mb-4 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
              <Cpu size={12} className="text-neon-violet" />
              Raisonnement Interne OMEGA
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 font-mono text-[9px]">
              {thoughtsList.map((thought, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-2 text-white/40"
                >
                  <span className="text-neon-violet shrink-0">[{new Date().toLocaleTimeString()}]</span>
                  <span className="leading-tight">{thought}</span>
                </motion.div>
              ))}
              {thoughtsList.length === 0 && (
                <div className="text-white/20 italic">En attente de signaux...</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Metrics */}
      <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-3 gap-2">
        <div className="flex flex-col items-center">
          <span className="text-[8px] text-white/30 uppercase tracking-widest mb-1">Confiance</span>
          <span className="text-xs font-bold text-emerald-400">99.8%</span>
        </div>
        <div className="flex flex-col items-center border-x border-white/10">
          <span className="text-[8px] text-white/30 uppercase tracking-widest mb-1">Signaux</span>
          <span className="text-xs font-bold text-neon-cyan">1.2M/s</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[8px] text-white/30 uppercase tracking-widest mb-1">Risque Global</span>
          <span className="text-xs font-bold text-red-400">Bas</span>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
