import React, { useState, useEffect, useRef } from 'react';
import { Clock, Zap, Activity } from 'lucide-react';

export function OmegaChronos() {
  const [time, setTime] = useState(new Date());
  const [nano, setNano] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now);
      setNano(Math.floor(Math.random() * 999999999)); // Simulated nanoseconds for effect
    }, 50); // Update frequently for "live" feel
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: false 
    });
  };

  return (
    <div className="fixed top-4 left-4 z-50 flex flex-col gap-1 pointer-events-none select-none">
      <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md border border-neon-cyan/30 px-3 py-1.5 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.2)]">
        <Clock size={14} className="text-neon-cyan animate-pulse" />
        <div className="font-mono text-neon-cyan text-sm font-bold tracking-widest">
          {formatTime(time)}
          <span className="text-[10px] text-neon-cyan/60 ml-1">
            .{time.getMilliseconds().toString().padStart(3, '0')}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md border border-neon-violet/30 px-3 py-1 rounded-lg">
        <Activity size={12} className="text-neon-violet" />
        <div className="font-mono text-neon-violet text-[10px] tracking-wider">
          OFFSET: +0.00000{Math.floor(Math.random() * 9)}ns
        </div>
      </div>
    </div>
  );
}
