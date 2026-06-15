import React, { useState, useEffect } from 'react';
import { 
  X, Download, Copy, Share2, FileText, Maximize2, Minimize2, 
  Trash2, Save, Check, ExternalLink, Code, Layout, Type
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';

interface OmegaNoteCanvasProps {
  content: string;
  title?: string;
  onClose: () => void;
  onUpdate?: (newContent: string) => void;
}

export function OmegaNoteCanvas({ content, title = "OMEGA CANVAS", onClose, onUpdate }: OmegaNoteCanvasProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableContent, setEditableContent] = useState(content);
  const [isMaximized, setIsMaximized] = useState(true);
  const [showCopySuccess, setShowCopySuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');

  // Only update editableContent if the incoming content is significantly different
  // (e.g., when switching conversations) to prevent cursor jumping during typing.
  useEffect(() => {
    if (content !== editableContent) {
      setEditableContent(content);
    }
  }, [content]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setEditableContent(newContent);
    if (onUpdate) {
      onUpdate(newContent);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editableContent);
    setShowCopySuccess(true);
    setTimeout(() => setShowCopySuccess(false), 2000);
  };

  const downloadTxt = () => {
    const blob = new Blob([editableContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadMarkdown = () => {
    const blob = new Blob([editableContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPDF = async () => {
    const element = document.getElementById('canvas-preview-content');
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#000000'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${title.toLowerCase().replace(/\s+/g, '_')}.pdf`);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: editableContent.slice(0, 100) + '...',
          url: window.location.href
        });
      } catch (err) {
        console.error("Share failed:", err);
        handleCopy();
      }
    } else {
      handleCopy();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={isMaximized ? "fixed inset-0 z-[100] bg-black flex flex-col" : "fixed bottom-4 right-4 w-[600px] h-[800px] z-[100] bg-black border border-neon-cyan/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden"}
    >
      {/* Header */}
      <div className="bg-black/80 border-b border-white/10 p-4 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center border border-neon-cyan/40">
            <FileText className="text-neon-cyan" size={18} />
          </div>
          <div>
            <h2 className="text-sm font-black text-white tracking-widest uppercase">{title}</h2>
            <div className="flex items-center gap-2 text-[8px] text-gray-500 font-mono">
              <span className="flex items-center gap-1"><Check size={8} /> SYNC: OK</span>
              <span className="flex items-center gap-1"><Layout size={8} /> OMEGA-V.INFINITY</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-white/5 rounded-lg p-1 mr-4">
            <button 
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${activeTab === 'preview' ? 'bg-neon-cyan text-black' : 'text-gray-400 hover:text-white'}`}
            >
              Preview
            </button>
            <button 
              onClick={() => setActiveTab('code')}
              className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${activeTab === 'code' ? 'bg-neon-cyan text-black' : 'text-gray-400 hover:text-white'}`}
            >
              Code
            </button>
          </div>

          <button onClick={handleCopy} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-neon-cyan transition-all relative">
            <Copy size={18} />
            <AnimatePresence>
              {showCopySuccess && (
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute -top-8 left-1/2 -translate-x-1/2 bg-neon-cyan text-black text-[8px] font-bold px-2 py-1 rounded whitespace-nowrap"
                >
                  COPIÉ !
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button onClick={handleShare} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-neon-violet transition-all">
            <Share2 size={18} />
          </button>
          
          <div className="relative group">
            <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-neon-gold transition-all">
              <Download size={18} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-40 bg-black border border-white/10 rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all z-50 shadow-2xl">
              <button onClick={downloadMarkdown} className="w-full px-4 py-2 text-left text-[10px] text-gray-400 hover:bg-white/5 hover:text-white flex items-center gap-2">
                <FileText size={12} /> Markdown (.md)
              </button>
              <button onClick={downloadTxt} className="w-full px-4 py-2 text-left text-[10px] text-gray-400 hover:bg-white/5 hover:text-white flex items-center gap-2">
                <Type size={12} /> Texte (.txt)
              </button>
              <button onClick={exportPDF} className="w-full px-4 py-2 text-left text-[10px] text-gray-400 hover:bg-white/5 hover:text-white flex items-center gap-2">
                <FileText size={12} /> PDF (.pdf)
              </button>
            </div>
          </div>

          <button onClick={() => setIsMaximized(!isMaximized)} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
            {isMaximized ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
          
          <button onClick={onClose} className="p-2 hover:bg-red-500/20 rounded-lg text-gray-400 hover:text-red-500 transition-all">
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow overflow-hidden flex">
        {activeTab === 'preview' ? (
          <div className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar bg-[#050505]">
            <div id="canvas-preview-content" className="max-w-4xl mx-auto markdown-body singularity-canvas">
              <ReactMarkdown 
                remarkPlugins={[remarkMath, remarkGfm]}
                rehypePlugins={[[rehypeKatex, { strict: false }], rehypeRaw]}
                components={{
                  h1: ({node, ...props}) => <h1 {...props} className="text-4xl font-black mb-8 text-white border-b border-white/10 pb-4 tracking-tighter" />,
                  h2: ({node, ...props}) => <h2 {...props} className="text-2xl font-bold mb-6 text-neon-cyan mt-12" />,
                  p: ({node, ...props}) => {
                    const content = props.children;
                    if (typeof content === 'string') {
                      const parts = content.split(/(\[\[.*?\]\])/g);
                      return (
                        <p {...props} className="text-lg leading-relaxed text-gray-300 mb-6">
                          {parts.map((part, i) => {
                            if (part.startsWith('[[') && part.endsWith(']]')) {
                              const entity = part.slice(2, -2);
                              return (
                                <span 
                                  key={i} 
                                  className="text-neon-gold font-bold cursor-help border-b border-neon-gold/30 hover:bg-neon-gold/10 transition-all px-1 rounded"
                                  title={`Analyse OMEGA : ${entity}`}
                                >
                                  {entity}
                                </span>
                              );
                            }
                            return part;
                          })}
                        </p>
                      );
                    }
                    return <p {...props} className="text-lg leading-relaxed text-gray-300 mb-6" />;
                  },
                  code({node, inline, className, children, ...props}: any) {
                    const match = /language-(\w+)/.exec(className || '');
                    const codeContent = String(children).replace(/\n$/, '');
                    
                    // SVG Auto-rendering in Canvas
                    const isSvg = match?.[1] === 'svg' || match?.[1] === 'xml' || codeContent.trim().startsWith('<svg');
                    
                    if (!inline && isSvg) {
                      return (
                        <div className="my-8 rounded-xl overflow-hidden border border-neon-cyan/20 bg-black/40 p-6 flex justify-center items-center shadow-2xl">
                          <div 
                            className="max-w-full max-h-[600px] flex justify-center items-center"
                            dangerouslySetInnerHTML={{ __html: codeContent }} 
                          />
                        </div>
                      );
                    }

                    return !inline && match ? (
                      <div className="my-8 rounded-xl overflow-hidden border border-white/10 bg-black">
                        <div className="bg-white/5 px-4 py-2 border-b border-white/10 flex justify-between items-center">
                          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{match[1]}</span>
                        </div>
                        <pre className="p-6 overflow-x-auto">
                          <code className={className} {...props}>
                            {children}
                          </code>
                        </pre>
                      </div>
                    ) : (
                      <code className="bg-white/10 px-1.5 py-0.5 rounded text-neon-cyan font-mono" {...props}>
                        {children}
                      </code>
                    )
                  }
                }}
              >
                {editableContent}
              </ReactMarkdown>
            </div>
          </div>
        ) : (
          <div className="flex-grow flex flex-col bg-[#050505]">
            <textarea
              value={editableContent}
              onChange={(e) => {
                setEditableContent(e.target.value);
                onUpdate?.(e.target.value);
              }}
              className="flex-grow p-8 bg-transparent text-gray-300 font-mono text-sm outline-none resize-none custom-scrollbar"
              spellCheck={false}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-black/80 border-t border-white/10 p-2 px-4 flex items-center justify-between text-[8px] font-mono text-gray-600 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <span>CHARS: {editableContent.length}</span>
          <span>WORDS: {editableContent.split(/\s+/).length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-neon-cyan">OMEGA-SINGULARITY-ZERO</span>
          <div className="w-1 h-1 rounded-full bg-neon-cyan animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}
