import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Cpu, Zap, Play, Code, Maximize2, Download, 
  RefreshCw, Check, AlertCircle, Terminal,
  Activity, Eye, Dices, Search, ExternalLink
} from 'lucide-react';

interface OmegaArtifactProps {
  title: string;
  type: 'app' | 'report' | 'manual' | 'calculator';
  code: string;
  description?: string;
  apiKey?: string;
}

export const OmegaArtifact: React.FC<OmegaArtifactProps> = ({ title, type, code, description, apiKey }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mode, setMode] = useState<'view' | 'code'>('view');
  const [status, setStatus] = useState('READY');

  const iframeSrc = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <script src="https://cdn.tailwindcss.com"></script>
        <script src="https://unpkg.com/lucide@latest"></script>
        <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
        <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
        <script type="importmap">
          {
            "imports": {
              "@google/genai": "https://esm.run/@google/genai",
              "three": "https://unpkg.com/three@0.160.0/build/three.module.js",
              "three/addons/": "https://unpkg.com/three@0.160.0/examples/jsm/"
            }
          }
        </script>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=JetBrains+Mono&display=swap');
          body { 
            background: transparent; 
            color: #00f2ff; 
            font-family: 'Orbitron', sans-serif; 
            overflow: auto; 
            margin: 0;
            padding: 20px;
          }
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0, 242, 255, 0.05); }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0, 242, 255, 0.2); border-radius: 10px; }
        </style>
        <script>
          window.GEMINI_API_KEY = "${apiKey || ''}";
        </script>
      </head>
      <body class="custom-scrollbar">
        ${code.includes('type="text/babel"') ? `<div id="root"></div>${code}` : code}
      </body>
    </html>
  `;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "my-8 rounded-2xl border border-neon-cyan/30 bg-black/60 backdrop-blur-xl overflow-hidden shadow-[0_0_40px_rgba(0,242,255,0.15)] flex flex-col",
        isExpanded ? "fixed inset-4 z-[100] m-0" : "min-h-[500px]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-neon-cyan/20 bg-neon-cyan/5">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Play size={14} className="text-neon-cyan fill-neon-cyan" />
            <Cpu size={20} className="text-neon-gold animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-neon-gold">
              ARTEFACT DE RÉSOLUTION : {title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-1.5 py-0.5 bg-neon-cyan/20 rounded text-[8px] font-bold text-neon-cyan uppercase tracking-widest border border-neon-cyan/30">
                HTML5 / JS
              </span>
              <span className="text-[9px] text-white/40 uppercase tracking-widest flex items-center gap-1">
                <Activity size={10} /> STATUS: {status}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              const blob = new Blob([iframeSrc], { type: 'text/html' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `${title.replace(/\s+/g, '_')}_omega_artifact.html`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            }}
            className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:bg-white/10 hover:text-neon-cyan transition-all"
            title="Télécharger l'Artefact"
          >
            <Download size={18} />
          </button>
          <button 
            onClick={() => setMode(mode === 'view' ? 'code' : 'view')}
            className={cn(
              "p-2 rounded-lg transition-all border",
              mode === 'code' ? "bg-neon-cyan text-black border-neon-cyan" : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
            )}
            title="Code Source"
          >
            <Code size={18} />
          </button>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:bg-white/10 transition-all"
            title={isExpanded ? "Réduire" : "Plein écran"}
          >
            <Maximize2 size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow relative bg-black/40">
        {mode === 'view' ? (
          <iframe 
            srcDoc={iframeSrc}
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-same-origin"
          />
        ) : (
          <pre className="absolute inset-0 p-6 overflow-auto custom-scrollbar font-mono text-xs text-neon-cyan/80 bg-[#050505]">
            <code>{code}</code>
          </pre>
        )}
      </div>

      {/* Footer / Actions */}
      <div className="px-6 py-4 border-t border-neon-cyan/20 bg-neon-cyan/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg text-[9px] font-bold uppercase tracking-widest text-neon-cyan hover:bg-neon-cyan/20 transition-all group">
            <Search size={12} /> ANALYSE DE VARIATIONS
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg text-[9px] font-bold uppercase tracking-widest text-neon-cyan hover:bg-neon-cyan/20 transition-all group">
            <Zap size={12} /> PROJECTION 4D
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg text-[9px] font-bold uppercase tracking-widest text-neon-cyan hover:bg-neon-cyan/20 transition-all group">
            <Cpu size={12} /> CALCUL STO...
          </button>
        </div>
        
        <div className="text-[9px] font-mono text-white/30 uppercase tracking-[0.2em]">
          STATUS: SINGULARITY_REACHED // OMEGA_ARCHON_VER_∞
        </div>
      </div>
    </motion.div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
