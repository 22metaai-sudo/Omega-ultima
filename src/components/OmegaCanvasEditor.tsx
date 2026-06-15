import React, { useRef, useState, useEffect } from 'react';
import { X, Check, Type, Square, Circle, ArrowRight, Pen, Undo, Trash2, Save } from 'lucide-react';

interface OmegaCanvasEditorProps {
  imageUrl: string;
  onSave: (imageDataUrl: string) => void;
  onCancel: () => void;
}

type Tool = 'pen' | 'square' | 'circle' | 'arrow' | 'text';

export function OmegaCanvasEditor({ imageUrl, onSave, onCancel }: OmegaCanvasEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<Tool>('pen');
  const [color, setColor] = useState('#06b6d4'); // Neon Cyan
  const [lineWidth, setLineWidth] = useState(3);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [snapshot, setSnapshot] = useState<ImageData | null>(null);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [textInput, setTextInput] = useState<{x: number, y: number, text: string} | null>(null);

  // Initialize Canvas with Image
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;
    setCtx(context);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageUrl;
    img.onload = () => {
      // Fit image to max dimensions while maintaining aspect ratio
      const maxWidth = window.innerWidth * 0.8;
      const maxHeight = window.innerHeight * 0.8;
      let width = img.width;
      let height = img.height;

      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width *= ratio;
        height *= ratio;
      }

      canvas.width = width;
      canvas.height = height;
      context.drawImage(img, 0, 0, width, height);
      saveState();
    };
    img.onerror = () => {
      console.error("Failed to load image for editing");
      // Fallback or alert
      alert("Impossible de charger l'image pour l'édition (Problème CORS ou URL invalide).");
      onCancel();
    };
  }, [imageUrl]);

  const saveState = () => {
    if (!canvasRef.current || !ctx) return;
    const data = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height);
    setHistory(prev => [...prev.slice(-10), data]); // Keep last 10 states
  };

  const undo = () => {
    if (history.length <= 1 || !ctx || !canvasRef.current) return;
    const newHistory = [...history];
    newHistory.pop(); // Remove current state
    const previousState = newHistory[newHistory.length - 1];
    ctx.putImageData(previousState, 0, 0);
    setHistory(newHistory);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!ctx || !canvasRef.current) return;
    
    const pos = getPos(e);
    setStartPos(pos);
    setIsDrawing(true);
    setSnapshot(ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height));

    if (tool === 'pen') {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    } else if (tool === 'text') {
      setTextInput({ x: pos.x, y: pos.y, text: '' });
      setIsDrawing(false);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !ctx || !canvasRef.current || !snapshot) return;
    
    const pos = getPos(e);
    
    // Restore snapshot for shapes to avoid trails
    if (tool !== 'pen') {
      ctx.putImageData(snapshot, 0, 0);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'pen') {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (tool === 'square') {
      ctx.strokeRect(startPos.x, startPos.y, pos.x - startPos.x, pos.y - startPos.y);
    } else if (tool === 'circle') {
      ctx.beginPath();
      const radius = Math.sqrt(Math.pow(pos.x - startPos.x, 2) + Math.pow(pos.y - startPos.y, 2));
      ctx.arc(startPos.x, startPos.y, radius, 0, 2 * Math.PI);
      ctx.stroke();
    } else if (tool === 'arrow') {
      drawArrow(ctx, startPos.x, startPos.y, pos.x, pos.y);
    }
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveState();
    }
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const drawArrow = (ctx: CanvasRenderingContext2D, fromX: number, fromY: number, toX: number, toY: number) => {
    const headlen = 15; // length of head in pixels
    const dx = toX - fromX;
    const dy = toY - fromY;
    const angle = Math.atan2(dy, dx);
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
    ctx.stroke();
  };

  const handleTextSubmit = () => {
    if (!ctx || !textInput) return;
    ctx.font = `${lineWidth * 5 + 10}px Inter, sans-serif`;
    ctx.fillStyle = color;
    ctx.fillText(textInput.text, textInput.x, textInput.y);
    setTextInput(null);
    saveState();
  };

  const handleSave = () => {
    if (!canvasRef.current) return;
    onSave(canvasRef.current.toDataURL('image/png'));
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4">
      {/* Toolbar */}
      <div className="bg-omega-panel border border-neon-cyan/20 rounded-xl p-2 mb-4 flex items-center gap-4 shadow-[0_0_30px_rgba(6,182,212,0.1)]">
        <div className="flex items-center gap-1 border-r border-white/10 pr-4">
          <ToolButton icon={Pen} active={tool === 'pen'} onClick={() => setTool('pen')} />
          <ToolButton icon={Square} active={tool === 'square'} onClick={() => setTool('square')} />
          <ToolButton icon={Circle} active={tool === 'circle'} onClick={() => setTool('circle')} />
          <ToolButton icon={ArrowRight} active={tool === 'arrow'} onClick={() => setTool('arrow')} />
          <ToolButton icon={Type} active={tool === 'text'} onClick={() => setTool('text')} />
        </div>
        
        <div className="flex items-center gap-2 border-r border-white/10 pr-4">
          <input 
            type="color" 
            value={color} 
            onChange={(e) => setColor(e.target.value)}
            className="w-8 h-8 rounded cursor-pointer bg-transparent border-none"
          />
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={lineWidth} 
            onChange={(e) => setLineWidth(parseInt(e.target.value))}
            className="w-24 accent-neon-cyan"
          />
        </div>

        <div className="flex items-center gap-1">
          <button onClick={undo} className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors">
            <Undo size={20} />
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative border border-white/10 rounded-lg overflow-hidden shadow-2xl bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uCTZhw1gGGYhAGBZIA/nYDCgBDAm9BGDWAAJyRCgLaBCAAgXwixzAS0pgAAAABJRU5ErkJggg==')]">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="cursor-crosshair touch-none"
        />
        {textInput && (
          <div 
            className="absolute" 
            style={{ left: textInput.x, top: textInput.y - 20 }}
          >
            <input
              autoFocus
              value={textInput.text}
              onChange={(e) => setTextInput({ ...textInput, text: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit()}
              onBlur={handleTextSubmit}
              className="bg-black/80 text-neon-cyan border border-neon-cyan/50 rounded px-2 py-1 outline-none"
              style={{ color: color, fontSize: `${lineWidth * 5 + 10}px` }}
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-4">
        <button 
          onClick={onCancel}
          className="flex items-center gap-2 px-6 py-2 rounded-full border border-red-500/50 text-red-500 hover:bg-red-500/10 transition-all uppercase tracking-widest text-xs font-bold"
        >
          <X size={16} /> Annuler
        </button>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-8 py-2 rounded-full bg-neon-cyan text-black hover:bg-white transition-all uppercase tracking-widest text-xs font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)]"
        >
          <Check size={16} /> Valider & Envoyer
        </button>
      </div>
    </div>
  );
}

function ToolButton({ icon: Icon, active, onClick }: { icon: any, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`p-2 rounded-lg transition-all ${active ? 'bg-neon-cyan text-black shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'hover:bg-white/10 text-white/70'}`}
    >
      <Icon size={20} />
    </button>
  );
}
