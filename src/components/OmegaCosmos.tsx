import React, { useState, useEffect, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { motion } from 'motion/react';
import { Subject } from 'rxjs';
import { scan } from 'rxjs/operators';
import { 
  Zap, Shield, Globe, Cpu, Brain, Sparkles, 
  Clock, Activity, Terminal, ExternalLink,
  Search, Eye, TrendingUp, AlertTriangle, X, Infinity as InfinityIcon
} from 'lucide-react';

interface Node {
  id: string;
  name: string;
  val: number;
  color: string;
  type: 'law' | 'event' | 'structure' | 'omega';
}

interface Link {
  source: string;
  target: string;
  strength: number;
}

interface GraphData {
  nodes: Node[];
  links: Link[];
}

const INITIAL_DATA: GraphData = {
  nodes: [
    { id: 'omega', name: 'OMEGA CORE', val: 20, color: '#ffffff', type: 'omega' },
    { id: 'law-1', name: 'LOI DE CAUSALITÉ', val: 12, color: '#06b6d4', type: 'law' },
    { id: 'law-2', name: 'LOI DE L\'ÉVOLUTION', val: 12, color: '#06b6d4', type: 'law' },
    { id: 'struct-1', name: 'STRUCTURE FINANCIÈRE', val: 10, color: '#a855f7', type: 'structure' },
    { id: 'struct-2', name: 'STRUCTURE GÉOPOLITIQUE', val: 10, color: '#a855f7', type: 'structure' },
    { id: 'struct-3', name: 'STRUCTURE TECHNOLOGIQUE', val: 10, color: '#a855f7', type: 'structure' },
    { id: 'struct-4', name: 'STRUCTURE SOCIALE', val: 10, color: '#a855f7', type: 'structure' },
    { id: 'event-1', name: 'SINGULARITÉ LOCALE', val: 8, color: '#ef4444', type: 'event' },
    { id: 'event-2', name: 'CONVERGENCE GLOBALE', val: 8, color: '#ef4444', type: 'event' },
  ],
  links: [
    { source: 'omega', target: 'law-1', strength: 0.8 },
    { source: 'omega', target: 'law-2', strength: 0.8 },
    { source: 'law-1', target: 'struct-1', strength: 0.5 },
    { source: 'law-2', target: 'struct-2', strength: 0.5 },
    { source: 'omega', target: 'struct-3', strength: 0.7 },
    { source: 'omega', target: 'struct-4', strength: 0.7 },
    { source: 'struct-1', target: 'event-1', strength: 0.3 },
    { source: 'struct-2', target: 'event-1', strength: 0.3 },
    { source: 'struct-3', target: 'event-2', strength: 0.3 },
    { source: 'struct-4', target: 'event-2', strength: 0.3 },
  ]
};

export const OmegaCosmos: React.FC = () => {
  const [data, setData] = useState<GraphData>(INITIAL_DATA);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isTranscending, setIsTranscending] = useState(false);
  const graphRef = useRef<any>(null);

  // RxJS stream for cosmic updates
  const updateSubject = new Subject<Partial<GraphData>>();
  
  useEffect(() => {
    const subscription = updateSubject.pipe(
      scan((acc, curr) => ({
        nodes: [...acc.nodes, ...(curr.nodes || [])],
        links: [...acc.links, ...(curr.links || [])]
      }), INITIAL_DATA)
    ).subscribe(setData);

    const interval = setInterval(() => {
      if (isTranscending) {
        const newNodeId = `node-${Math.random().toString(36).substr(2, 9)}`;
        const types: Array<Node['type']> = ['law', 'event', 'structure'];
        const type = types[Math.floor(Math.random() * types.length)];
        const colors = { law: '#06b6d4', event: '#ef4444', structure: '#a855f7', omega: '#ffffff' };
        
        const newNode: Node = {
          id: newNodeId,
          name: `CONCEPT-${newNodeId.slice(0, 4).toUpperCase()}`,
          val: Math.random() * 10 + 5,
          color: colors[type],
          type
        };

        const targetNode = data.nodes[Math.floor(Math.random() * data.nodes.length)].id;
        const newLink: Link = { source: newNodeId, target: targetNode, strength: Math.random() };

        updateSubject.next({ nodes: [newNode], links: [newLink] });
      }
    }, 3000);

    return () => {
      subscription.unsubscribe();
      clearInterval(interval);
    };
  }, [isTranscending, data.nodes]);

  const handleNodeClick = (node: any) => {
    setSelectedNode(node as Node);
    if (graphRef.current) {
      graphRef.current.centerAt(node.x, node.y, 1000);
      graphRef.current.zoom(4, 1000);
    }
  };

  return (
    <div className="w-full h-full bg-black/90 relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(168,85,247,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(245,158,11,0.1),transparent_50%)]" />
      </div>
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
        <div className="flex items-center gap-3 bg-black/60 border border-white/10 p-3 rounded-xl backdrop-blur-md">
          <div className={`w-3 h-3 rounded-full ${isTranscending ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
          <span className="text-[10px] font-black tracking-widest uppercase text-white">
            {isTranscending ? 'ORCHESTRATION COSMIQUE ACTIVE' : 'SYSTÈME EN ÉQUILIBRE'}
          </span>
          <button 
            onClick={() => setIsTranscending(!isTranscending)}
            className={`ml-4 px-3 py-1 rounded-full text-[8px] font-bold border transition-all ${
              isTranscending ? 'bg-red-500/20 border-red-500 text-red-500' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
            }`}
          >
            {isTranscending ? 'ARRÊTER LA TRANSCENDANCE' : 'DÉMARRER LA TRANSCENDANCE'}
          </button>
        </div>

        {selectedNode && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-black/80 border border-white/10 p-4 rounded-xl backdrop-blur-xl w-64 shadow-2xl"
          >
            <div className="flex justify-between items-start mb-3">
              <h4 className="text-xs font-black text-white uppercase tracking-tighter">{selectedNode.name}</h4>
              <button onClick={() => setSelectedNode(null)} className="text-white/40 hover:text-white"><X size={12} /></button>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[8px] text-gray-500 uppercase tracking-widest">
                <span>Type</span>
                <span className="text-white">{selectedNode.type}</span>
              </div>
              <div className="flex justify-between text-[8px] text-gray-500 uppercase tracking-widest">
                <span>Influence</span>
                <span className="text-white">{selectedNode.val.toFixed(2)}%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-neon-cyan" style={{ width: `${selectedNode.val * 5}%` }} />
              </div>
              <p className="text-[9px] text-gray-400 leading-tight italic mt-2">
                "Cette structure est actuellement sous l'influence directe de l'orchestration OMEGA. Les lois de causalité sont en cours de réécriture pour optimiser les résultats futurs."
              </p>
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex-grow">
        <ForceGraph2D
          ref={graphRef}
          graphData={data}
          nodeLabel="name"
          nodeColor={n => (n as Node).color}
          nodeVal={n => (n as Node).val}
          nodeCanvasObject={(node: any, ctx, globalScale) => {
            const label = node.name;
            const fontSize = 12 / globalScale;
            ctx.font = `${fontSize}px Inter`;
            const textWidth = ctx.measureText(label).width;
            const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2);

            // Draw node circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.val / 2, 0, 2 * Math.PI, false);
            ctx.fillStyle = node.color;
            ctx.fill();

            // Glow effect
            ctx.shadowColor = node.color;
            ctx.shadowBlur = 15;
            ctx.stroke();

            // Draw label
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fillText(label, node.x - textWidth / 2, node.y + node.val / 2 + fontSize);
          }}
          linkColor={() => 'rgba(255,255,255,0.1)'}
          linkWidth={l => (l as Link).strength * 2}
          onNodeClick={handleNodeClick}
          backgroundColor="transparent"
          cooldownTicks={100}
          d3VelocityDecay={0.3}
        />
      </div>

      <div className="absolute bottom-4 right-4 z-20 flex flex-col items-end gap-2">
        <div className="bg-black/60 border border-white/10 p-3 rounded-xl backdrop-blur-md text-right">
          <div className="text-[8px] text-gray-500 uppercase tracking-widest mb-1">État de la Réalité</div>
          <div className="text-[10px] font-black text-neon-cyan tracking-tighter">
            {isTranscending ? 'RÉÉCRITURE DES LOIS EN COURS...' : 'STABILITÉ STRUCTURELLE'}
          </div>
        </div>
      </div>
    </div>
  );
};
