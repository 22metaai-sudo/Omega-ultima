import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RefreshCw } from 'lucide-react';

export const OmegaFilmPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setFrame((prev) => (prev + 1) % 100);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <div className="p-6 bg-black border border-red-900/50 rounded-2xl shadow-[0_0_30px_rgba(239,68,68,0.2)]">
      <h2 className="text-2xl font-black text-red-500 mb-4 uppercase tracking-widest">OmegaFilmPlayer</h2>
      <div className="aspect-video bg-zinc-900 rounded-xl flex items-center justify-center relative overflow-hidden">
        <div className="text-red-500/50 font-mono text-xs absolute top-2 left-2">FRAME: {frame}</div>
        <motion.div 
          animate={{ scale: isPlaying ? [1, 1.2, 1] : 1 }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-20 h-20 bg-red-600/20 rounded-full blur-xl"
        />
      </div>
      <div className="flex gap-4 mt-4">
        <button onClick={() => setIsPlaying(!isPlaying)} className="p-3 bg-red-600/20 rounded-lg text-red-500">
          {isPlaying ? <Pause /> : <Play />}
        </button>
        <button onClick={() => setFrame(0)} className="p-3 bg-zinc-800 rounded-lg text-zinc-400">
          <RefreshCw />
        </button>
      </div>
    </div>
  );
};
