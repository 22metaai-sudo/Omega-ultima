import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Bot, User, FileText, Copy, Download, RefreshCw, Zap, 
  Terminal, Activity, Globe, Cpu, Search, Trash2, ChevronLeft, ChevronRight, Hexagon
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import rehypeExternalLinks from 'rehype-external-links';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { OmegaMatrix } from './OmegaMatrix';
import { MathVisualization } from './MathVisualization';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Message {
  id: string;
  role: 'user' | 'asi';
  content: string;
  timestamp: Date;
  modelUsed?: string;
  files?: Array<{ name: string; type: string; size: number }>;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: Date;
}

const SvgContext = React.createContext(false);

const svgPropsMap: Record<string, string> = {
  'font-size': 'fontSize',
  'stroke-width': 'strokeWidth',
  'text-anchor': 'textAnchor',
  'attributename': 'attributeName',
  'repeatcount': 'repeatCount',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'fill-opacity': 'fillOpacity',
  'stroke-opacity': 'strokeOpacity',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'font-family': 'fontFamily',
  'font-weight': 'fontWeight',
  'text-decoration': 'textDecoration',
  'animatetransform': 'animateTransform',
};

const fixSvgProps = (props: any) => {
  const fixed: any = {};
  for (const key in props) {
    if (svgPropsMap[key.toLowerCase()]) {
      fixed[svgPropsMap[key.toLowerCase()]] = props[key];
    } else {
      fixed[key] = props[key];
    }
  }
  return fixed;
};

export function MessageBubble({ msg, onCopy, onDownload, onReload, onSuggestion, onEdit }: { 
  msg: Message, 
  onCopy: () => void, 
  onDownload: () => void, 
  onReload: () => void, 
  onSuggestion: (label: string) => void,
  onEdit?: () => void
}) {
  const isASI = msg.role === 'asi';

  // Extract Suggestions
  const suggestionRegex = /:::SUGGESTIONS:::[\s\n]*(\[[\s\S]*?\])/;
  const suggestionMatch = msg.content.match(suggestionRegex);
  let suggestions: any[] = [];
  let cleanContent = msg.content;

  if (suggestionMatch) {
    try {
      suggestions = JSON.parse(suggestionMatch[1]);
      cleanContent = msg.content.replace(suggestionMatch[0], '');
    } catch (e) {
      console.error("Failed to parse suggestions", e);
    }
  }

  // Split for Visualization (HTML & MATH)
  const parts = cleanContent.split(/(:::\s*(?:HTML|MATH)_VISUALIZATION[\s\S]*?:::)/g);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex gap-4 max-w-4xl mx-auto w-full",
        msg.role === 'user' ? "justify-end" : "justify-start"
      )}
    >
      {isASI && (
        <div className="w-8 h-8 rounded-full bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/30 shrink-0 mt-1">
          <Bot size={16} className="text-neon-cyan" />
        </div>
      )}

      <div className={cn(
        "relative p-6 rounded-3xl max-w-[95%] shadow-2xl overflow-hidden group transition-all duration-500",
        msg.role === 'user' 
          ? "bg-gradient-to-br from-neon-cyan/20 to-transparent border border-neon-cyan/30 text-white" 
          : "bg-gradient-to-br from-black/60 via-black/40 to-transparent border border-white/10 text-gray-200 w-full backdrop-blur-xl"
      )}>
        {isASI && (
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Hexagon size={120} className="text-neon-cyan animate-pulse" />
          </div>
        )}
        
        <div className="flex items-center justify-between mb-4 opacity-60 text-[10px] uppercase tracking-[0.3em] font-black font-mono border-b border-white/5 pb-2">
          <div className="flex items-center gap-2">
            {isASI ? <Zap size={12} className="text-neon-gold animate-pulse" /> : <User size={12} className="text-neon-purple" />}
            <span>{msg.role === 'user' ? 'OPERATOR' : 'OMEGA ARCHON :: LOI DE RÉSOLUTION PURE'}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>{msg.timestamp.toLocaleTimeString()}</span>
            {isASI && <span className="text-neon-cyan">V.INFINITY</span>}
          </div>
        </div>
        
        <div className="flex-grow space-y-4 overflow-hidden">
          {msg.files && msg.files.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {msg.files.map((f, i) => (
                <div key={i} className="flex items-center gap-2 bg-black/40 border border-white/10 px-3 py-1.5 rounded-lg text-[10px]">
                  <FileText size={14} className="text-neon-cyan" />
                  <div className="flex flex-col">
                    <span className="font-bold">{f.name}</span>
                    <span className="opacity-40">{(f.size / 1024).toFixed(1)} KB</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {isASI && (
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-green-500/10 text-green-400 border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                DÉMONSTRATION ORIGINALE
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
                RÉSOLUTION PURE 100%
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-neon-violet/10 text-neon-violet border border-neon-violet/30 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-violet animate-pulse" />
                SYNCHRONICITÉ TEMPORELLE
              </span>
            </div>
          )}

          <div className="prose prose-invert prose-sm max-w-none font-sans leading-relaxed">
            {parts.map((part, i) => {
              if (part.match(/^:::\s*HTML_VISUALIZATION/)) {
                try {
                  let htmlStr = part.replace(/^:::\s*HTML_VISUALIZATION/, '').replace(/:::$/, '').trim();
                  htmlStr = htmlStr.replace(/^```html\s*/, '').replace(/^```\s*/, '').replace(/```$/, '');
                  return <OmegaMatrix key={i} htmlContent={htmlStr} />;
                } catch (e) {
                  return <div key={i} className="text-red-500 text-xs">[ERREUR RENDU HTML]</div>;
                }
              }
              
              if (part.match(/^:::\s*MATH_VISUALIZATION/)) {
                try {
                  let jsonStr = part.replace(/^:::\s*MATH_VISUALIZATION/, '').replace(/:::$/, '').trim();
                  jsonStr = jsonStr.replace(/^```json\s*/, '').replace(/^```\s*/, '').replace(/```$/, '');
                  const mathData = JSON.parse(jsonStr);
                  return <MathVisualization key={i} data={mathData} />;
                } catch (e) {
                  return <div key={i} className="text-red-500 text-xs">[ERREUR RENDU MATH]</div>;
                }
              }

              if (part.startsWith(':::')) return null;
              if (!part.trim()) return null;

              return (
                <ReactMarkdown 
                  key={i}
                  remarkPlugins={[remarkMath, remarkGfm]}
                  rehypePlugins={[rehypeKatex, rehypeRaw, [rehypeExternalLinks, { target: '_blank' }]]}
                  components={{
                    h1: ({node, ...props}) => <h1 {...props} className="text-2xl font-black text-neon-cyan mb-4 mt-6 border-b border-neon-cyan/20 pb-1 uppercase tracking-tighter glitch-text" />,
                    h2: ({node, ...props}) => <h2 {...props} className="text-xl font-bold text-neon-purple mb-3 mt-5" />,
                    svg: ({node, ...props}) => (
                      <SvgContext.Provider value={true}>
                        <svg {...fixSvgProps(props)} />
                      </SvgContext.Provider>
                    ),
                    path: ({node, ...props}) => {
                      const isSvg = React.useContext(SvgContext);
                      if (!isSvg) return <span className="text-neon-cyan font-mono">&lt;path {Object.keys(props).filter(k => k !== 'children').map(k => `${k}="${props[k]}"`).join(' ')} /&gt;</span>;
                      return <path {...fixSvgProps(props)} />;
                    },
                    text: ({node, ...props}) => {
                      const isSvg = React.useContext(SvgContext);
                      if (!isSvg) return <span className="text-neon-cyan font-mono">&lt;text {Object.keys(props).filter(k => k !== 'children').map(k => `${k}="${props[k]}"`).join(' ')}&gt;{props.children}&lt;/text&gt;</span>;
                      return <text {...fixSvgProps(props)} />;
                    },
                    animate: ({node, ...props}) => {
                      const isSvg = React.useContext(SvgContext);
                      if (!isSvg) return <span className="text-neon-cyan font-mono">&lt;animate {Object.keys(props).filter(k => k !== 'children').map(k => `${k}="${props[k]}"`).join(' ')} /&gt;</span>;
                      return <animate {...fixSvgProps(props)} />;
                    },
                    animatetransform: ({node, ...props}) => {
                      const isSvg = React.useContext(SvgContext);
                      if (!isSvg) return <span className="text-neon-cyan font-mono">&lt;animateTransform {Object.keys(props).filter(k => k !== 'children').map(k => `${k}="${props[k]}"`).join(' ')} /&gt;</span>;
                      return <animateTransform {...fixSvgProps(props)} />;
                    },
                    circle: ({node, ...props}) => <circle {...fixSvgProps(props)} />,
                    rect: ({node, ...props}) => <rect {...fixSvgProps(props)} />,
                    line: ({node, ...props}) => <line {...fixSvgProps(props)} />,
                    polyline: ({node, ...props}) => <polyline {...fixSvgProps(props)} />,
                    polygon: ({node, ...props}) => <polygon {...fixSvgProps(props)} />,
                    g: ({node, ...props}) => <g {...fixSvgProps(props)} />,
                    defs: ({node, ...props}) => <defs {...fixSvgProps(props)} />,
                    linearGradient: ({node, ...props}) => <linearGradient {...fixSvgProps(props)} />,
                    radialGradient: ({node, ...props}) => <radialGradient {...fixSvgProps(props)} />,
                    stop: ({node, ...props}) => <stop {...fixSvgProps(props)} />,
                    code({node, inline, className, children, ...props}: any) {
                      const match = /language-(\w+)/.exec(className || '')
                      return !inline && match ? (
                        <div className="relative group my-4">
                          <pre className="bg-black/50 p-4 rounded-lg border border-white/10 overflow-x-auto">
                            <code className={className} {...props}>{children}</code>
                          </pre>
                        </div>
                      ) : (
                        <code className="bg-white/10 px-1.5 py-0.5 rounded text-neon-cyan font-mono text-xs" {...props}>{children}</code>
                      )
                    },
                  } as any}
                >
                  {part}
                </ReactMarkdown>
              );
            })}
          </div>

          {suggestions.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {suggestions.map((s: any, i: number) => (
                <button
                  key={i}
                  onClick={() => onSuggestion(s.label)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-neon-cyan/5 hover:bg-neon-cyan/10 border border-neon-cyan/20 hover:border-neon-cyan/50 rounded-full transition-all group"
                >
                  <Zap size={12} className="text-neon-cyan group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-neon-cyan/80 group-hover:text-neon-cyan uppercase tracking-wide">{s.label}</span>
                </button>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
             <button onClick={onCopy} className="p-1.5 hover:bg-white/10 rounded-md text-white/50 hover:text-white transition-colors" title="Copier"><Copy size={12} /></button>
             <button onClick={onDownload} className="p-1.5 hover:bg-white/10 rounded-md text-white/50 hover:text-white transition-colors" title="Télécharger"><Download size={12} /></button>
             {isASI && <button onClick={onReload} className="p-1.5 hover:bg-white/10 rounded-md text-white/50 hover:text-white transition-colors" title="Régénérer"><RefreshCw size={12} /></button>}
             {!isASI && onEdit && <button onClick={onEdit} className="p-1.5 hover:bg-white/10 rounded-md text-white/50 hover:text-white transition-colors" title="Éditer"><Search size={12} /></button>}
          </div>
        </div>
      </div>

      {!isASI && (
        <div className="w-8 h-8 rounded-full bg-neon-purple/10 flex items-center justify-center border border-neon-purple/30 shrink-0 mt-1">
          <User size={16} className="text-neon-purple" />
        </div>
      )}
    </motion.div>
  );
}

export function MetricItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[8px] opacity-40 tracking-widest">{label}</span>
      <span className="text-xs font-bold text-neon-gold">{value}</span>
    </div>
  );
}

export function QuickAction({ label, onClick, icon: Icon }: { label: string, onClick: () => void, icon: any }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-3 p-4 rounded-xl bg-neon-cyan/5 border border-neon-cyan/20 hover:bg-neon-cyan/20 hover:border-neon-cyan hover:scale-105 transition-all text-left group"
    >
      <Icon className="text-neon-gold group-hover:text-neon-cyan transition-colors" size={20} />
      <span className="text-xs uppercase tracking-wider text-neon-cyan/80 group-hover:text-white">{label}</span>
    </button>
  );
}

export function HistorySection({ title, items, activeId, onSelect, onDelete }: { 
  title: string, items: Conversation[], activeId: string | null, onSelect: (id: string) => void, onDelete: (id: string, e: React.MouseEvent) => void 
}) {
  if (items.length === 0) return null;

  const handleCopy = (e: React.MouseEvent, item: Conversation) => {
    e.stopPropagation();
    const text = item.messages.map(m => `${m.role.toUpperCase()}:\n${m.content}`).join('\n\n');
    navigator.clipboard.writeText(text);
  };

  const handleDownload = (e: React.MouseEvent, item: Conversation) => {
    e.stopPropagation();
    const text = item.messages.map(m => `${m.role.toUpperCase()}:\n${m.content}`).join('\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `omega_nexus_${item.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-1">
      <h3 className="text-[10px] uppercase tracking-[3px] font-black text-neon-cyan/60 px-2 py-2 border-b border-neon-cyan/5 mb-2">{title}</h3>
      {items.map(item => (
        <div
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={cn(
            "w-full text-left p-3 rounded-lg text-xs transition-all group flex items-center justify-between cursor-pointer",
            activeId === item.id ? "bg-neon-cyan/20 border border-neon-cyan/30 text-neon-cyan" : "hover:bg-white/5 text-neon-cyan/60"
          )}
        >
          <span className="truncate flex-grow pr-2">{item.title}</span>
          <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button onClick={(e) => handleCopy(e, item)} className="p-1.5 hover:text-white transition-colors" title="Copier">
              <Copy size={14} />
            </button>
            <button onClick={(e) => handleDownload(e, item)} className="p-1.5 hover:text-white transition-colors" title="Télécharger">
              <Download size={14} />
            </button>
            <button onClick={(e) => onDelete(item.id, e)} className="p-1.5 hover:text-red-400 transition-colors" title="Supprimer">
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
