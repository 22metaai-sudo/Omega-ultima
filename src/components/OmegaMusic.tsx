import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music as MusicIcon, Download, Share2, Repeat, Shuffle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OmegaMusicProps {
  title: string;
  artist: string;
  style: string;
  lyrics?: string;
  duration?: string;
  coverUrl?: string;
  audioUrl?: string;
}

export function OmegaMusic({ 
  title, 
  artist = "OMEGA ARCHON", 
  style, 
  lyrics, 
  duration = "03:42",
  coverUrl = "https://picsum.photos/seed/cyberpunk-music/800/800",
  audioUrl 
}: OmegaMusicProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);

  // Simulate progress
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const totalSeconds = 222; // 3:42
    const currentSeconds = Math.floor((progress / 100) * totalSeconds);
    const mins = Math.floor(currentSeconds / 60).toString().padStart(2, '0');
    const secs = (currentSeconds % 60).toString().padStart(2, '0');
    setCurrentTime(`${mins}:${secs}`);
  }, [progress]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto my-8 overflow-hidden rounded-3xl border border-neon-cyan/30 bg-black/60 backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.15)] group"
    >
      <div className="flex flex-col md:flex-row">
        {/* Cover Art */}
        <div className="w-full md:w-64 h-64 relative overflow-hidden">
          <img 
            src={coverUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-neon-cyan/20 backdrop-blur-md border border-neon-cyan/40 flex items-center justify-center">
              <MusicIcon size={14} className="text-neon-cyan" />
            </div>
            <span className="text-[10px] font-bold text-neon-cyan uppercase tracking-widest">Suno Engine V.3</span>
          </div>
          
          {/* Visualizer overlay */}
          <div className="absolute bottom-0 left-0 w-full h-12 flex items-end justify-center gap-1 px-4 pb-2 opacity-60">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: isPlaying ? [4, Math.random() * 30 + 10, 4] : 4 }}
                transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                className="w-1 bg-neon-cyan rounded-full"
              />
            ))}
          </div>
        </div>

        {/* Player Controls */}
        <div className="flex-grow p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight mb-1">{title}</h3>
                <p className="text-neon-cyan font-mono text-xs uppercase tracking-[3px] opacity-70">{artist}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-white/40 hover:text-neon-cyan transition-colors"><Share2 size={16} /></button>
                <button className="p-2 text-white/40 hover:text-neon-cyan transition-colors"><Download size={16} /></button>
              </div>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-2 py-0.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-[9px] font-bold text-neon-cyan uppercase tracking-widest">
                {style}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-neon-violet/10 border border-neon-violet/30 text-[9px] font-bold text-neon-violet uppercase tracking-widest">
                48kHz / 24-bit
              </span>
            </div>
          </div>

          <div className="mt-8">
            {/* Progress Bar */}
            <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden cursor-pointer group/progress">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-cyan to-neon-violet transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
              <div 
                className="absolute top-0 left-0 h-full w-full opacity-0 group-hover/progress:opacity-100 transition-opacity"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  setProgress((x / rect.width) * 100);
                }}
              />
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-mono text-white/40">
              <span>{currentTime}</span>
              <span>{duration}</span>
            </div>

            {/* Main Controls */}
            <div className="flex items-center justify-center gap-6 mt-4">
              <button className="text-white/40 hover:text-neon-cyan transition-colors"><Shuffle size={18} /></button>
              <button className="text-white/60 hover:text-white transition-colors"><SkipBack size={24} fill="currentColor" /></button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-14 h-14 rounded-full bg-neon-cyan flex items-center justify-center text-black hover:scale-105 transition-transform shadow-[0_0_20px_rgba(6,182,212,0.5)]"
              >
                {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
              </button>
              <button className="text-white/60 hover:text-white transition-colors"><SkipForward size={24} fill="currentColor" /></button>
              <button className="text-white/40 hover:text-neon-cyan transition-colors"><Repeat size={18} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Lyrics Section */}
      {lyrics && (
        <div className="border-t border-white/10 p-6 bg-black/20">
          <h4 className="text-[10px] font-bold text-neon-cyan uppercase tracking-[4px] mb-4 opacity-50">Paroles Manifestées</h4>
          <div className="max-h-40 overflow-y-auto custom-scrollbar pr-4">
            <pre className="text-sm text-white/70 font-serif italic leading-relaxed whitespace-pre-wrap">
              {lyrics}
            </pre>
          </div>
        </div>
      )}
    </motion.div>
  );
}
