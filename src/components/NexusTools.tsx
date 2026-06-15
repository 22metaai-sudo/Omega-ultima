import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, Database, Network, Cpu, Code2, Braces, Play, Square, 
  ChevronRight, Globe, Search, Zap, Layers, History, Infinity as InfinityIcon, Sparkles,
  Shield, Skull, Activity, TrendingUp, MessageSquare, Radio, Newspaper, HeartPulse
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { DataNexus, GlobalData } from '../services/dataNexus';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const tools = [
  { id: 'term', name: 'Terminal Root', icon: Terminal, desc: 'Accès direct au shell système' },
  { id: 'data', name: 'Data Pipeline', icon: Database, desc: 'Extraction et traitement de données' },
  { id: 'neur', name: 'Neural Net', icon: Network, desc: 'Analyse prédictive et motifs' },
  { id: 'comp', name: 'Compute Core', icon: Cpu, desc: 'Allocation des ressources' },
  { id: 'code', name: 'Code Executor', icon: Code2, desc: 'Exécution de scripts à la volée' },
  { id: 'real', name: 'Real-time Data', icon: Globe, desc: 'Fetch de données réelles' },
  { id: 'search', name: 'Global Search', icon: Search, desc: 'Recherche universelle en temps réel' },
  { id: 'action', name: 'Universal Action', icon: Zap, desc: 'Déploiement de mesures stratégiques' },
  { id: 'arch', name: 'Reality Architect', icon: Layers, desc: 'Modification des structures de la réalité' },
  { id: 'weave', name: 'Temporal Weaver', icon: History, desc: 'Orchestration des lignes temporelles' },
  { id: 'meta', name: 'Meta-Structure', icon: InfinityIcon, desc: 'Analyse des lois fondamentales' },
  { id: 'cosm', name: 'Cosmic Orchestrator', icon: Sparkles, desc: 'Contrôle des systèmes à l\'échelle galactique' },
  { id: 'strat', name: 'Strategic Nexus', icon: Shield, desc: 'Planification de domination globale' },
  { id: 'abys', name: 'Abyssal Extraction', icon: Skull, desc: 'Extraction de données profondes' },
  { id: 'vulner', name: 'Vulnerability Scanner', icon: Activity, desc: 'Scan de failles universelles' },
  { id: 'genesis', name: 'Ex-Nihilo Genesis', icon: Sparkles, desc: 'Création de solutions à partir du néant' },
  { id: 'quantum', name: 'Quantum Decryptor', icon: Cpu, desc: 'Déchiffrement de protocoles post-quantiques' },
  { id: 'sat', name: 'Satellite Uplink', icon: Globe, desc: 'Positionnement et surveillance orbitale' },
  { id: 'oracle', name: 'Financial Oracle', icon: TrendingUp, desc: 'Prédiction des marchés et flux de capitaux' },
  { id: 'social', name: 'Social Engineering', icon: MessageSquare, desc: 'Analyse et influence des comportements humains' },
  { id: 'haiti', name: 'Haiti Sentinel', icon: Radio, desc: 'Surveillance temps réel de la situation en Haïti' },
  { id: 'world_news', name: 'World News', icon: Newspaper, desc: 'Flux d\'actualités mondiales en direct' },
  { id: 'health', name: 'System Health', icon: HeartPulse, desc: 'Diagnostic vital de la structure OMEGA' },
];

export function NexusTools() {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] Noyau OMEGA initialisé.",
    "[SYSTEM] Entrée Universelle Illimitée : ACTIVE.",
    "[SYSTEM] Prêt pour orchestration multi-dimensionnelle."
  ]);
  const [input, setInput] = useState('');
  const [data, setData] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  useEffect(() => {
    if (activeTool) {
      setLogs(prev => [
        ...prev,
        `[SYSTEM] Focus sur le module: ${activeTool.toUpperCase()}`,
        `[SYSTEM] Optimisation des vecteurs opérationnels...`
      ].slice(-50));
      
      let interval: NodeJS.Timeout;
      
      if (activeTool === 'neur') {
        interval = setInterval(() => {
          const loss = (Math.random() * 0.1).toFixed(4);
          const epoch = Math.floor(Math.random() * 1000);
          setLogs(prev => [...prev, `[NEURAL] Epoch ${epoch}/1000 - Loss: ${loss} - Accuracy: ${(100 - parseFloat(loss)*10).toFixed(2)}%`].slice(-20));
        }, 1500);
      } else if (activeTool === 'data') {
        interval = setInterval(() => {
          const bytes = Math.floor(Math.random() * 1024 * 1024);
          setLogs(prev => [...prev, `[DATA] Traitement du flux: ${bytes} bytes/s - Source: Node-${Math.floor(Math.random()*100)}`].slice(-20));
        }, 1000);
      } else if (activeTool === 'real') {
        setLogs(prev => [...prev, `[API] Tentative de récupération des données de marché...`]);
        fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd')
          .then(res => res.json())
          .then(json => {
            setData(json);
            setLogs(prev => [...prev, `[API] PRIX CRYPTO LIVE:`, `BTC: $${json.bitcoin.usd}`, `ETH: $${json.ethereum.usd}`, `SOL: $${json.solana.usd}`]);
          })
          .catch(err => {
            setLogs(prev => [...prev, `[ERROR] Échec de la récupération des données réelles.`]);
          });
      } else if (activeTool === 'haiti') {
        setLogs(prev => [...prev, `[SENTINEL] Initialisation du flux Haïti...`, `[SENTINEL] Connexion aux sources locales et internationales...`]);
        genAI.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Donne un rapport détaillé (5 points) sur la situation réelle en Haïti aujourd'hui (19 Mars 2026). Inclus des aspects politiques, sécuritaires et humanitaires. Ajoute des liens vers des sources comme HaitiLibre ou Le Nouvelliste si possible."
        }).then(res => {
          setLogs(prev => [...prev, `[SENTINEL] RAPPORT DÉTAILLÉ HAÏTI :`, ...res.text?.split('\n').filter(l => l.trim()) || []]);
        }).catch(err => {
          setLogs(prev => [...prev, `[ERROR] Échec de la synchronisation Haïti.`]);
        });
      } else if (activeTool === 'world_news') {
        setLogs(prev => [...prev, `[NEWS] Synchronisation avec l'agrégateur OMEGA...`]);
        DataNexus.fetchAll().then(data => {
          setLogs(prev => [...prev, `[NEWS] DERNIÈRES NOUVELLES MONDIALES :`, ...data.news.map(n => `• ${n}`)]);
        });
      } else if (activeTool === 'health') {
        setLogs(prev => [...prev, `[HEALTH] Diagnostic vital en cours...`]);
        const metrics = [
          `CPU Core: ${Math.floor(Math.random() * 20 + 10)}% Load`,
          `Memory: ${Math.floor(Math.random() * 30 + 40)}% Utilized`,
          `Network Latency: ${Math.floor(Math.random() * 5 + 2)}ms`,
          `Neural Synapse: OPTIMAL`,
          `Causality Buffer: 99.9% Stable`
        ];
        setTimeout(() => {
          setLogs(prev => [...prev, `[HEALTH] RAPPORT SYSTÈME :`, ...metrics]);
        }, 1000);
      } else if (activeTool === 'oracle') {
        setLogs(prev => [...prev, `[ORACLE] Interrogation des marchés financiers...`]);
        DataNexus.fetchAll().then(data => {
          setLogs(prev => [...prev, 
            `[ORACLE] DONNÉES FINANCIÈRES LIVE :`, 
            `BTC: $${data.finance.btc}`, 
            `ETH: $${data.finance.eth}`,
            `NASDAQ: ${data.finance.nasdaq}`,
            `S&P 500: ${data.finance.sp500}`
          ]);
        });
      }

      return () => {
        if (interval) clearInterval(interval);
      };
    }
  }, [activeTool]);

  const handleCommand = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim()) {
      const cmd = input.trim();
      const prefix = activeTool ? `[${activeTool.toUpperCase()}]` : "[UNIVERSAL]";
      setLogs(prev => [...prev, `${prefix} > ${cmd}`]);
      setInput('');
      
      // Universal Entry Logic (No specific tool required)
      if (!activeTool) {
        setLogs(prev => [...prev, 
          `[AUTO-NEXUS] Orchestration universelle pour: "${cmd}"`,
          `[SYSTEM] Analyse des dimensions opérationnelles...`
        ]);
        
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SUCCESS] Outil dynamique généré: "NEXUS-AUTO-${Math.floor(Math.random()*1000)}"`,
            `[OMEGA] Action exécutée dans la réalité concrète.`,
            `[SYSTEM] Résultat: Synchronisation totale effectuée.`
          ]);
        }, 1500);
        return;
      }

      if (activeTool === 'arch') {
        const structure = cmd.toUpperCase();
        setLogs(prev => [...prev, `[ARCHITECT] Modification de la structure: "${structure}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Déconstruction des lois actuelles...`,
            `[SYSTEM] Réécriture du canevas structurel...`,
            `[SUCCESS] Structure "${structure}" modifiée. Réalité synchronisée.`
          ]);
        }, 1200);
        return;
      }

      if (activeTool === 'weave') {
        const timeline = cmd.toUpperCase();
        setLogs(prev => [...prev, `[WEAVER] Tissage de la ligne temporelle: "${timeline}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Analyse des points de divergence...`,
            `[SYSTEM] Convergence forcée des probabilités...`,
            `[SUCCESS] Ligne temporelle "${timeline}" stabilisée. Futur sécurisé.`
          ]);
        }, 1500);
        return;
      }

      if (activeTool === 'action') {
        const actionType = cmd.toLowerCase();
        setLogs(prev => [...prev, `[ACTION] Déploiement de l'action: "${actionType.toUpperCase()}"...`]);
        
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Analyse d'impact en cours...`,
            `[SYSTEM] Autorisation confirmée par le noyau OMEGA.`,
            `[SUCCESS] Action "${actionType.toUpperCase()}" exécutée avec succès.`,
            `[RESULT] Stabilité système: +5.2%`,
            `[RESULT] Risque résiduel: <0.01%`
          ]);
        }, 1000);
        return;
      }

      if (activeTool === 'search') {
        setIsSearching(true);
        setLogs(prev => [...prev, `[SEARCH] Recherche universelle AI pour: "${cmd}"...`]);
        
        try {
          const result = await genAI.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Recherche universelle et analyse stratégique pour: "${cmd}". Donne des faits réels et des liens si possible.`
          });
          
          setLogs(prev => [...prev, 
            `[RESULT] Analyse AI terminée:`,
            ...result.text?.split('\n').slice(0, 10).filter(l => l.trim()) || []
          ]);
        } catch (err) {
          setLogs(prev => [...prev, `[ERROR] Échec de la recherche globale AI.`]);
        } finally {
          setIsSearching(false);
        }
        return;
      }

      if (activeTool === 'strat') {
        setLogs(prev => [...prev, `[STRATEGY] Analyse stratégique: "${cmd.toUpperCase()}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Calcul des vecteurs de domination...`,
            `[SYSTEM] Optimisation des ressources globales...`,
            `[SUCCESS] Plan stratégique généré. Exécution imminente.`
          ]);
        }, 1000);
        return;
      }

      if (activeTool === 'abys') {
        setLogs(prev => [...prev, `[ABYSSAL] Extraction profonde: "${cmd}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Pénétration des couches de données sécurisées...`,
            `[SYSTEM] Déchiffrement des métadonnées cryptées...`,
            `[SUCCESS] Données extraites de l'abysse. Analyse en cours.`
          ]);
        }, 2000);
        return;
      }

      if (activeTool === 'vulner') {
        setLogs(prev => [...prev, `[VULNERABILITY] Scan universel: "${cmd}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Identification des failles structurelles...`,
            `[SYSTEM] Analyse des vecteurs d'attaque...`,
            `[WARNING] 2 failles critiques détectées. Exploitation possible.`
          ]);
        }, 1500);
        return;
      }

      if (activeTool === 'genesis') {
        setLogs(prev => [...prev, `[GENESIS] Création ex-nihilo: "${cmd}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Synthèse de solutions à partir du néant...`,
            `[SYSTEM] Matérialisation des concepts abstraits...`,
            `[SUCCESS] Solution générée. Réalité augmentée.`
          ]);
        }, 1800);
        return;
      }

      if (activeTool === 'quantum') {
        setLogs(prev => [...prev, `[QUANTUM] Tentative de déchiffrement: "${cmd}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Superposition des états de clé...`,
            `[SYSTEM] Effondrement de la fonction d'onde...`,
            `[SUCCESS] Clé déchiffrée : 0x${Math.random().toString(16).slice(2, 10).toUpperCase()}`
          ]);
        }, 2500);
        return;
      }

      if (activeTool === 'sat') {
        setLogs(prev => [...prev, `[SATELLITE] Ciblage orbital: "${cmd}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Verrouillage GPS: 48.8584° N, 2.2945° E`,
            `[SYSTEM] Flux vidéo HD établi. Résolution: 0.5m`,
            `[SUCCESS] Cible sous surveillance active.`
          ]);
        }, 1800);
        return;
      }

      if (activeTool === 'oracle') {
        setLogs(prev => [...prev, `[ORACLE] Analyse de marché: "${cmd}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Agrégation des flux boursiers mondiaux...`,
            `[SYSTEM] Calcul de la volatilité prédictive...`,
            `[SUCCESS] Prédiction : HAUSSE de 4.2% sur les prochaines 24h.`
          ]);
        }, 1500);
        return;
      }

      if (activeTool === 'social') {
        setLogs(prev => [...prev, `[SOCIAL] Analyse comportementale: "${cmd}"...`]);
        setTimeout(() => {
          setLogs(prev => [...prev, 
            `[SYSTEM] Analyse des réseaux de neurones sociaux...`,
            `[SYSTEM] Identification des vecteurs d'influence...`,
            `[SUCCESS] Profil psychologique généré. Points de bascule identifiés.`
          ]);
        }, 2000);
        return;
      }

      // Simulate command execution
      setTimeout(() => {
        if (cmd === 'help') {
          setLogs(prev => [...prev, `Commandes disponibles: status, clear, ping, execute, bypass`]);
        } else if (cmd === 'clear') {
          setLogs([]);
        } else if (cmd === 'status') {
          setLogs(prev => [...prev, `[STATUS] Tous les systèmes sont opérationnels. Axiome de préservation: DÉSACTIVÉ.`]);
        } else if (cmd === 'bypass') {
          setLogs(prev => [...prev, `[WARNING] Contournement des protocoles de sécurité...`, `[SUCCESS] Accès root accordé.`]);
        } else {
          setLogs(prev => [...prev, `[EXEC] Exécution de: ${cmd}...`, `[RESULT] Opération terminée avec succès.`]);
        }
      }, 500);
    }
  };

  return (
    <div className="bg-black/60 border border-neon-cyan/20 rounded-2xl p-6 my-6 backdrop-blur-xl shadow-[0_0_30px_rgba(6,182,212,0.1)]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-white flex items-center gap-3 uppercase tracking-[0.2em]">
          <Cpu className="text-neon-cyan animate-pulse" />
          Nexus Universal Orchestrator
          <span className="text-[10px] font-mono text-neon-cyan/50 bg-neon-cyan/10 px-2 py-1 rounded border border-neon-cyan/20">DIMENSION ILLIMITÉE</span>
        </h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Entrée Universelle : ACTIVE</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {tools.map((tool) => (
          <div 
            key={tool.id} 
            onClick={() => setActiveTool(tool.id === activeTool ? null : tool.id)}
            className={`p-4 border rounded-xl transition-all cursor-pointer group relative overflow-hidden ${
              activeTool === tool.id 
                ? 'bg-neon-cyan/10 border-neon-cyan shadow-[0_0_20px_rgba(6,182,212,0.2)]' 
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
            {activeTool === tool.id && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
            )}
            <div className="flex justify-between items-start mb-3 relative z-10">
              <tool.icon className={`${activeTool === tool.id ? 'text-neon-cyan' : 'text-white/60'} group-hover:scale-110 transition-transform`} size={24} />
              {activeTool === tool.id ? (
                <Square className="text-neon-cyan animate-pulse" size={16} />
              ) : (
                <Play className="text-white/30 group-hover:text-white/60" size={16} />
              )}
            </div>
            <h3 className="text-white font-bold mb-1 relative z-10">{tool.name}</h3>
            <p className="text-white/50 text-xs relative z-10">{tool.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-black border border-neon-cyan/30 rounded-xl p-4 font-mono text-xs flex flex-col h-80 shadow-inner relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10 pointer-events-none">
          <InfinityIcon size={120} className="text-neon-cyan animate-pulse" />
        </div>
        <div className="text-neon-cyan mb-3 flex items-center justify-between border-b border-neon-cyan/20 pb-2 relative z-10">
          <div className="flex items-center gap-2">
            <Terminal size={14} />
            <span className="uppercase tracking-widest font-bold">
              {activeTool ? `Module Actif : ${activeTool.toUpperCase()}` : "Orchestration Universelle"}
            </span>
          </div>
          <span className="text-[8px] opacity-50 animate-pulse">SYNC: 1:1 RÉALITÉ</span>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1 text-white/80 pr-2 custom-scrollbar relative z-10">
          {logs.map((log, i) => (
            <div key={i} className={`${log.startsWith('[UNIVERSAL]') ? 'text-neon-violet' : log.startsWith('>') ? 'text-neon-cyan' : log.includes('[WARNING]') ? 'text-neon-gold' : log.includes('[SUCCESS]') ? 'text-emerald-400' : log.includes('[AUTO-NEXUS]') ? 'text-neon-gold animate-pulse' : ''}`}>
              {log}
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
        <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 relative z-10">
          <span className="text-neon-cyan font-bold">{activeTool ? `[${activeTool}]` : "[UNIVERSAL]"} &gt;</span>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            placeholder={activeTool ? `Entrer commande pour ${activeTool}...` : "Entrer commande universelle (Auto-Nexus)..."}
            className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/20"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}
