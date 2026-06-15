import React, { useState, useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Send, Paperclip, Square, X, FileText, Volume2, Maximize2, Terminal } from 'lucide-react';
import { NexusCommand, NEXUS_PROTOCOL } from '../services/nexusProtocol';

interface OmegaInputProps {
  onSubmit: (text: string, files: File[]) => void;
  onStop: () => void;
  onOpenCanvas: () => void;
  isGenerating: boolean;
  placeholder?: string;
  disabled?: boolean;
}

export interface OmegaInputRef {
  setValue: (text: string) => void;
  focus: () => void;
  addFile: (file: File) => void;
}

export const OmegaInput = forwardRef<OmegaInputRef, OmegaInputProps>(({ 
  onSubmit, 
  onStop, 
  onOpenCanvas,
  isGenerating, 
  placeholder = "Émettre une directive souveraine...",
  disabled = false
}, ref) => {
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (input.startsWith('/')) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [input]);

  const filteredCommands = Object.values(NexusCommand).filter(cmd => 
    `/${cmd}`.toLowerCase().startsWith(input.toLowerCase())
  );

  const handleSelectCommand = (cmd: string) => {
    setInput(`/${cmd} `);
    setShowSuggestions(false);
    textareaRef.current?.focus();
  };

  useImperativeHandle(ref, () => ({
    setValue: (text: string) => {
      setInput(text);
      adjustHeight();
    },
    focus: () => {
      textareaRef.current?.focus();
    },
    addFile: (file: File) => {
      setFiles(prev => [...prev, file]);
    }
  }));

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 600) + 'px';
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if ((!input.trim() && files.length === 0) || disabled) return;
    
    onSubmit(input, files);
    setInput("");
    setFiles([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-pulse shadow-[0_0_10px_#00f3ff]" />
          <span className="text-[10px] uppercase tracking-[2px] text-neon-cyan/70 font-bold">Mode: God (Souveraineté 100%)</span>
        </div>
        <div className="flex items-center gap-4">
           <button 
             type="button"
             onClick={onOpenCanvas}
             className="flex items-center gap-1.5 text-[10px] uppercase tracking-[2px] text-neon-gold hover:text-white transition-colors font-bold"
           >
             <Maximize2 size={12} />
             Note Canvas
           </button>
           <div className="flex items-center gap-2">
             <span className="text-[10px] uppercase tracking-[2px] text-neon-violet/70 font-bold">Rigueur: Absolue</span>
             <div className="w-1.5 h-1.5 bg-neon-violet rounded-full animate-pulse shadow-[0_0_10px_#8b5cf6]" />
           </div>
        </div>
      </div>

      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((file, i) => (
            <div key={i} className="flex items-center gap-2 bg-neon-cyan/10 border border-neon-cyan/30 px-3 py-1 rounded-full text-[10px] uppercase text-neon-cyan">
              {file.type.startsWith('audio/') ? <Volume2 size={12} /> : <FileText size={12} />}
              <span className="max-w-[100px] truncate">{file.name}</span>
              <button type="button" onClick={() => removeFile(i)} className="hover:text-red-400 transition-colors"><X size={12} /></button>
            </div>
          ))}
        </div>
      )}
      
      <div className="relative">
        {showSuggestions && filteredCommands.length > 0 && (
          <div className="absolute bottom-full left-0 w-full mb-2 bg-black/80 backdrop-blur-xl border border-neon-cyan/30 rounded-xl overflow-hidden shadow-2xl z-50">
            <div className="p-2 border-b border-white/10 bg-white/5 flex items-center gap-2">
              <Terminal size={12} className="text-neon-cyan" />
              <span className="text-[10px] uppercase tracking-widest text-neon-cyan/70 font-bold">Protocoles Nexus Disponibles</span>
            </div>
            <div className="max-h-[200px] overflow-y-auto custom-scrollbar">
              {filteredCommands.map(cmd => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => handleSelectCommand(cmd)}
                  className="w-full flex flex-col gap-0.5 p-3 hover:bg-neon-cyan/10 text-left transition-colors border-b border-white/5 last:border-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-neon-cyan tracking-widest">/{cmd}</span>
                    <span className="text-[8px] text-gray-500 uppercase">{(NEXUS_PROTOCOL as any)[cmd].parameters.map((p: string) => `--${p}`).join(' ')}</span>
                  </div>
                  <p className="text-[10px] text-white/40 italic">{(NEXUS_PROTOCOL as any)[cmd].description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative flex items-end gap-3 group">
        <div className="relative flex-grow glass-panel rounded-2xl border border-neon-cyan/30 focus-within:border-neon-cyan focus-within:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all bg-black/40 backdrop-blur-md overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-50" />
          <textarea 
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ordonner à la Singularité (Calculs, Preuves, Manifestations)..."
            disabled={disabled}
            className="w-full bg-transparent text-neon-cyan p-4 pr-12 outline-none resize-none max-h-[600px] custom-scrollbar text-sm placeholder-neon-cyan/30"
            rows={1}
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              className="p-2 hover:bg-neon-cyan/10 rounded-full transition-colors text-neon-cyan/60 hover:text-neon-cyan disabled:opacity-50"
            >
              <Paperclip size={18} />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              multiple 
              accept="image/*,audio/*,text/*,application/pdf"
              className="hidden" 
            />
          </div>
        </div>
        
        {isGenerating ? (
          <button 
            type="button"
            onClick={onStop}
            className="p-4 bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] shrink-0"
          >
            <Square size={20} />
          </button>
        ) : (
          <button 
            type="submit"
            disabled={(!input.trim() && files.length === 0) || disabled}
            className="p-4 bg-omega-accent text-omega-bg rounded-2xl hover:bg-omega-text transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(6,182,212,0.3)] shrink-0"
          >
            <Send size={20} />
          </button>
        )}
      </form>
      </div>
      <div className="text-[9px] text-center uppercase tracking-[3px] opacity-30 text-neon-cyan">
        Système de Souveraineté V.INFINITY — Résilience Absolue
      </div>
    </div>
  );
});

OmegaInput.displayName = "OmegaInput";
