import React, { useState } from 'react';
import { Download, RefreshCw, Edit, Maximize2, X, Check, Wand2, PenTool, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OmegaCanvasEditor } from './OmegaCanvasEditor';

interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: Date;
}

interface OmegaVisualProps {
  images: GeneratedImage[];
  onRegenerate: (prompt: string) => void;
  onEdit: (image: GeneratedImage, annotatedImage?: string) => void;
}

export function OmegaVisual({ images, onRegenerate, onEdit }: OmegaVisualProps) {
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);
  const [editingImage, setEditingImage] = useState<GeneratedImage | null>(null);

  const downloadImage = (url: string, index: number) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `omega-visual-${index}-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const openInNewTab = (url: string) => {
    // If it's a data URL, we need to handle it carefully as Chrome blocks top-level navigation to data URLs
    if (url.startsWith('data:')) {
      const win = window.open();
      if (win) {
        win.document.write(`
          <html>
            <head>
              <title>OMEGA VISUAL - ${new Date().toLocaleString()}</title>
              <style>
                body { margin: 0; background: #000; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
                img { max-width: 100%; height: auto; box-shadow: 0 0 50px rgba(6,182,212,0.3); border: 1px solid rgba(6,182,212,0.2); }
              </style>
            </head>
            <body>
              <img src="${url}" />
            </body>
          </html>
        `);
        win.document.close();
      }
    } else {
      window.open(url, '_blank');
    }
  };

  if (images.length === 0) return null;

  return (
    <div className="w-full my-6 space-y-4">
      <div className="flex items-center gap-2 text-neon-cyan/60 text-[10px] uppercase tracking-widest font-mono mb-2">
        <Wand2 size={12} />
        <span>Manifestation de la Loi Visuelle ({images.length})</span>
      </div>

      <div className={`grid gap-4 ${images.length === 1 ? 'grid-cols-1 max-w-md' : 'grid-cols-2 md:grid-cols-3'}`}>
        {images.map((img, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative aspect-square rounded-xl overflow-hidden border border-neon-cyan/20 bg-black/40 shadow-lg hover:shadow-neon-cyan/20 transition-all"
          >
            <img 
              src={img.url} 
              alt={img.prompt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Download Button - Always visible outside or on top */}
            <button 
              onClick={(e) => { e.stopPropagation(); downloadImage(img.url, idx); }}
              className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-neon-cyan/40 text-neon-cyan rounded-md border border-neon-cyan/30 transition-all z-10 opacity-0 group-hover:opacity-100"
              title="Télécharger"
            >
              <Download size={14} />
            </button>
            
            {/* Overlay Actions */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 backdrop-blur-sm">
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedImage(img)}
                  className="p-2 bg-neon-cyan/10 hover:bg-neon-cyan/30 text-neon-cyan rounded-full border border-neon-cyan/30 transition-all"
                  title="Plein Écran"
                >
                  <Maximize2 size={16} />
                </button>
                <button 
                  onClick={() => openInNewTab(img.url)}
                  className="p-2 bg-neon-cyan/10 hover:bg-neon-cyan/30 text-neon-cyan rounded-full border border-neon-cyan/30 transition-all"
                  title="Ouvrir (Nouvel Onglet)"
                >
                  <ExternalLink size={16} />
                </button>
                <button 
                  onClick={() => downloadImage(img.url, idx)}
                  className="p-2 bg-neon-cyan/10 hover:bg-neon-cyan/30 text-neon-cyan rounded-full border border-neon-cyan/30 transition-all"
                  title="Télécharger"
                >
                  <Download size={16} />
                </button>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => onRegenerate(img.prompt)}
                  className="p-2 bg-neon-violet/10 hover:bg-neon-violet/30 text-neon-violet rounded-full border border-neon-violet/30 transition-all"
                  title="Régénérer (Variante)"
                >
                  <RefreshCw size={16} />
                </button>
                <button 
                  onClick={() => setEditingImage(img)}
                  className="p-2 bg-neon-gold/10 hover:bg-neon-gold/30 text-neon-gold rounded-full border border-neon-gold/30 transition-all"
                  title="Édition Profonde / Annotation"
                >
                  <PenTool size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Canvas Editor Modal */}
      <AnimatePresence>
        {editingImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
          >
            <OmegaCanvasEditor 
              imageUrl={editingImage.url}
              onCancel={() => setEditingImage(null)}
              onSave={(annotatedDataUrl) => {
                onEdit(editingImage, annotatedDataUrl);
                setEditingImage(null);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
            onClick={() => setSelectedImage(null)}
          >
            <div className="absolute top-4 right-4 flex gap-4 z-50">
               <button 
                onClick={(e) => { e.stopPropagation(); openInNewTab(selectedImage.url); }}
                className="p-2 text-white/50 hover:text-neon-cyan transition-colors"
                title="Ouvrir (Nouvel Onglet)"
              >
                <ExternalLink size={24} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); downloadImage(selectedImage.url, 0); }}
                className="p-2 text-white/50 hover:text-neon-cyan transition-colors"
                title="Télécharger"
              >
                <Download size={24} />
              </button>
              <button 
                className="p-2 text-white/50 hover:text-red-500 transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X size={32} />
              </button>
            </div>
            
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage.url} 
              alt={selectedImage.prompt}
              className="max-w-full max-h-full rounded-lg shadow-[0_0_100px_rgba(6,182,212,0.2)] border border-neon-cyan/30 object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none">
              <span className="inline-block bg-black/80 px-6 py-3 rounded-full text-sm font-mono text-neon-cyan border border-neon-cyan/20 backdrop-blur-md shadow-xl">
                {selectedImage.prompt}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
