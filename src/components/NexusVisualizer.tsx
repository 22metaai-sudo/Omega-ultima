import React, { useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Text, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell
} from 'recharts';
import { Activity, Globe, Cpu, Zap, TrendingUp, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { SystemDiagnostics } from './RealTimeReality';

// --- Three.js Components ---

function DataParticles({ count = 500 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, [count]);

  const pointsRef = React.useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.001;
      pointsRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <Points ref={pointsRef} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00ffff"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function NeuralCore() {
  const meshRef = React.useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color="#a855f7"
          speed={3}
          distort={0.4}
          radius={1}
          emissive="#4c1d95"
          emissiveIntensity={2}
          roughness={0}
          metalness={1}
        />
      </Sphere>
    </Float>
  );
}

// --- Main Visualization Component ---

export const NexusVisualizer: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  
  useEffect(() => {
    const generateInitialData = () => {
      const initial = [];
      for (let i = 0; i < 20; i++) {
        initial.push({
          time: i,
          entropy: 40 + Math.random() * 20,
          influence: 60 + Math.random() * 30,
          load: 20 + Math.random() * 60
        });
      }
      return initial;
    };

    setData(generateInitialData());

    const interval = setInterval(() => {
      setData(prev => {
        const nextTime = prev[prev.length - 1].time + 1;
        const newData = {
          time: nextTime,
          entropy: Math.max(10, Math.min(100, prev[prev.length - 1].entropy + (Math.random() - 0.5) * 10)),
          influence: Math.max(10, Math.min(100, prev[prev.length - 1].influence + (Math.random() - 0.5) * 5)),
          load: Math.max(10, Math.min(100, prev[prev.length - 1].load + (Math.random() - 0.5) * 15))
        };
        return [...prev.slice(1), newData];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-6 w-full p-6 bg-black/80 border border-white/10 rounded-3xl backdrop-blur-3xl shadow-2xl font-mono">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-cyan/20 rounded-lg">
            <Activity className="text-neon-cyan" size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-white uppercase tracking-widest">Nexus System Monitoring</h3>
            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Analyse de l'état systémique en temps réel</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-gray-500 uppercase">Stabilité</span>
            <span className="text-xs font-bold text-emerald-400">99.99%</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-gray-500 uppercase">Latence</span>
            <span className="text-xs font-bold text-neon-cyan">0.02ms</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Visualization */}
        <div className="lg:col-span-2 h-[400px] bg-black/40 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-4 left-4 z-10">
            <div className="flex items-center gap-2 px-3 py-1 bg-black/60 border border-white/10 rounded-full backdrop-blur-md">
              <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
              <span className="text-[10px] text-white font-bold uppercase tracking-widest">Flux Neuronal 3D</span>
            </div>
          </div>
          
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <NeuralCore />
            <DataParticles count={1000} />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>

          <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-2">
            <div className="p-3 bg-black/60 border border-white/10 rounded-xl backdrop-blur-md">
              <div className="text-[8px] text-gray-500 uppercase mb-1">Entropie Actuelle</div>
              <div className="text-xl font-black text-neon-cyan tracking-tighter">
                {data[data.length - 1]?.entropy.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>

        {/* Side Stats */}
        <div className="flex flex-col gap-4">
          <div className="flex-1 p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="text-red-500" size={16} />
                <span className="text-[10px] font-bold text-white uppercase">Entropie Systémique</span>
              </div>
              <TrendingUp className="text-gray-500" size={14} />
            </div>
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <Line 
                    type="monotone" 
                    dataKey="entropy" 
                    stroke="#ef4444" 
                    strokeWidth={2} 
                    dot={false}
                    isAnimationActive={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid #333', fontSize: '10px' }}
                    itemStyle={{ color: '#ef4444' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex-1 p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Globe className="text-neon-gold" size={16} />
                <span className="text-[10px] font-bold text-white uppercase">Influence Globale</span>
              </div>
              <TrendingUp className="text-gray-500" size={14} />
            </div>
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorInfluence" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="influence" 
                    stroke="#fbbf24" 
                    fillOpacity={1} 
                    fill="url(#colorInfluence)" 
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Cpu className="text-neon-cyan" size={16} />
            <span className="text-[10px] font-bold text-white uppercase">Charge Neuronale par Secteur</span>
          </div>
        </div>
        <div className="h-[150px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(-10)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#000', border: '1px solid #333', fontSize: '10px' }}
              />
              <Bar dataKey="load" radius={[4, 4, 0, 0]}>
                {data.slice(-10).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.load > 80 ? '#ef4444' : '#00ffff'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <SystemDiagnostics />
    </div>
  );
};
