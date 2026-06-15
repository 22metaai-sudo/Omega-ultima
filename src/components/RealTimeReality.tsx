import React, { useState, useEffect } from 'react';
import { Activity, Zap, Globe, Cpu, TrendingUp, ShieldAlert, Volume2, Radio, Map, Terminal, Search, Cloud, Sun, CloudRain, CloudLightning, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import { DataNexus, type GlobalData } from '../services/dataNexus';
import { io } from 'socket.io-client';

export const DroneDashboard = () => {
  const [drones, setDrones] = useState<any[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Connect to the WebSocket server
    const socket = io(import.meta.env.VITE_APP_URL || window.location.origin, {
      path: '/socket.io',
      transports: ['websocket', 'polling']
    });

    socket.on('connect', () => {
      setConnected(true);
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('initial_drones', (data) => {
      setDrones(data);
    });

    socket.on('drones_update', (data) => {
      setDrones(data);
    });

    socket.on('drone_update', (data) => {
      setDrones(prev => prev.map(d => d.id === data.id ? data : d));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="p-4 bg-black/60 border border-white/10 rounded-xl space-y-4 mt-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black tracking-[3px] text-neon-cyan uppercase flex items-center gap-2">
          <Navigation size={14} />
          Flotte de Drones OMEGA
        </h3>
        <span className={`text-[8px] font-mono ${connected ? 'text-green-500' : 'text-red-500'} flex items-center gap-1`}>
          <div className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          {connected ? 'WS CONNECTÉ' : 'WS DÉCONNECTÉ'}
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {drones.map(drone => (
          <div key={drone.id} className="p-3 bg-white/5 border border-white/10 rounded-lg flex flex-col gap-2 relative overflow-hidden">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-white">{drone.id}</span>
              <span className={`text-[8px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider
                ${drone.status === 'active' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 
                  drone.status === 'charging' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 
                  'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {drone.status}
              </span>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] text-white/40 uppercase">
                <span>Batterie</span>
                <span className={drone.battery < 20 ? 'text-red-400' : 'text-neon-cyan'}>{drone.battery.toFixed(1)}%</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${drone.battery < 20 ? 'bg-red-500' : 'bg-neon-cyan'}`} 
                  style={{ width: `${drone.battery}%` }} 
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="flex flex-col">
                <span className="text-[7px] text-white/40 uppercase">Altitude</span>
                <span className="text-[10px] text-white font-mono">{drone.altitude.toFixed(1)}m</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[7px] text-white/40 uppercase">Vitesse</span>
                <span className="text-[10px] text-white font-mono">{drone.speed.toFixed(1)}km/h</span>
              </div>
              <div className="flex flex-col col-span-2">
                <span className="text-[7px] text-white/40 uppercase">Position (Lat/Lng)</span>
                <span className="text-[9px] text-neon-gold font-mono">{drone.lat.toFixed(4)}, {drone.lng.toFixed(4)}</span>
              </div>
            </div>
          </div>
        ))}
        
        {drones.length === 0 && (
          <div className="col-span-full text-center py-4 text-[10px] text-white/40 font-mono">
            En attente des données de télémétrie...
          </div>
        )}
      </div>
    </div>
  );
};

export const RealTimeMonitor = () => {
  const [data, setData] = useState<GlobalData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await DataNexus.fetchAll();
      setData(res);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 1000 * 60 * 5); // Refresh every 5 mins
    return () => clearInterval(interval);
  }, []);

  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-black/40 border-y border-neon-cyan/10 backdrop-blur-md relative z-20">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-2 h-2 rounded-full bg-neon-cyan" />
          <span className="text-[10px] font-mono text-neon-cyan/60 uppercase tracking-widest">Initialisation Flux Nexus...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-black/40 border-y border-neon-cyan/10 backdrop-blur-md relative z-20">
      <div className="flex flex-col gap-1">
        <span className="text-[8px] font-mono text-neon-cyan/60 uppercase tracking-widest flex items-center gap-1">
          <TrendingUp size={10} /> FINANCE LIVE
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-white">BTC: ${data.finance.btc}</span>
          <span className="text-[10px] font-bold text-white">ETH: ${data.finance.eth}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1 border-l border-white/5 pl-4">
        <span className="text-[8px] font-mono text-neon-gold/60 uppercase tracking-widest flex items-center gap-1">
          <Cloud size={10} /> MÉTÉO GLOBALE
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-white">{data.weather.city}</span>
          <span className="text-[10px] font-black text-neon-gold">{data.weather.temp}°C</span>
          <span className="text-[10px] text-white/40">({data.weather.condition})</span>
        </div>
      </div>
      <div className="flex flex-col gap-1 border-l border-white/5 pl-4 col-span-1 md:col-span-2">
        <span className="text-[8px] font-mono text-neon-violet/60 uppercase tracking-widest flex items-center gap-1">
          <Globe size={10} /> FLUX INFO MONDIAL
        </span>
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-1.5 h-1.5 rounded-full bg-neon-violet animate-pulse shrink-0" />
          <div className="flex gap-4 animate-marquee whitespace-nowrap">
            {data.news.map((n, i) => (
              <span key={i} className="text-[10px] text-white/80">{n}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const SystemDiagnostics = () => {
  return (
    <div className="p-4 bg-black/60 border border-white/10 rounded-xl space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black tracking-[3px] text-neon-cyan uppercase">Diagnostics Système OMEGA</h3>
        <span className="text-[8px] font-mono text-green-500">OPÉRATIONNEL</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex justify-between text-[8px] text-white/40 uppercase">
            <span>Charge Neuronale</span>
            <span>82%</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-neon-cyan w-[82%]" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-[8px] text-white/40 uppercase">
            <span>Intégrité du Noyau</span>
            <span>99.9%</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-neon-gold w-[99.9%]" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-[8px] text-white/40 uppercase">
            <span>Latence Nexus</span>
            <span>14ms</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-neon-violet w-[14%]" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-[8px] text-white/40 uppercase">
            <span>Souveraineté</span>
            <span>ABSOLUE</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const LiveSportsTicker = () => {
  const [matches, setMatches] = useState<GlobalData['sports']>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await DataNexus.fetchAll();
      setMatches(res.sports);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 1000 * 60 * 2); // Refresh every 2 mins
    return () => clearInterval(interval);
  }, []);

  if (loading || !matches || matches.length === 0) {
    return (
      <div className="flex gap-4 p-2 animate-pulse">
        <div className="w-32 h-12 bg-white/5 rounded-lg" />
        <div className="w-32 h-12 bg-white/5 rounded-lg" />
        <div className="w-32 h-12 bg-white/5 rounded-lg" />
      </div>
    );
  }

  return (
    <div className="flex gap-6 overflow-x-auto py-2 custom-scrollbar no-scrollbar">
      {matches.map(m => (
        <div key={m.id} className="flex flex-col gap-1 min-w-[150px] p-2 bg-white/5 border border-white/10 rounded-lg shrink-0">
          <span className="text-[7px] text-white/40 uppercase tracking-widest">{m.league}</span>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-white truncate max-w-[60px]">{m.home}</span>
            <span className="text-[10px] font-black text-neon-cyan mx-2">{m.score}</span>
            <span className="text-[10px] font-bold text-white truncate max-w-[60px]">{m.away}</span>
          </div>
          <span className="text-[8px] text-neon-gold/60 text-center">{m.time}</span>
        </div>
      ))}
    </div>
  );
};
