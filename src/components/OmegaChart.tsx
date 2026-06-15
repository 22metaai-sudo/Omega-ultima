import React from 'react';
import { motion } from 'motion/react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, ScatterChart, Scatter,
  ComposedChart, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { AlertTriangle } from 'lucide-react';

interface Series {
  key: string;
  color?: string;
  name?: string;
  type?: 'line' | 'bar' | 'area' | 'scatter'; // For ComposedChart
}

interface OmegaChartProps {
  type: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'composed' | 'radar' | '3d';
  data: any[];
  xKey: string;
  series: Series[];
  title?: string;
}

const COLORS = ['#06b6d4', '#a855f7', '#f59e0b', '#10b981', '#ef4444'];

export function OmegaChart({ type, data = [], xKey, series = [], title }: OmegaChartProps) {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="w-full h-[300px] bg-omega-panel/50 border border-omega-border rounded-xl p-4 my-6 flex flex-col items-center justify-center text-xs text-omega-muted font-mono gap-2">
        <AlertTriangle size={20} className="text-neon-gold" />
        <span>[AUCUNE DONNÉE DISPONIBLE POUR LA VISUALISATION]</span>
      </div>
    );
  }

  // Ensure series is an array
  const safeSeries = Array.isArray(series) ? series : [];

  if (safeSeries.length === 0 && type !== 'pie') {
    // If no series provided, try to infer from data keys (excluding xKey)
    const keys = Object.keys(data[0]).filter(k => k !== xKey);
    keys.forEach(k => safeSeries.push({ key: k, name: k }));
  }

  const renderChart = () => {
    try {
      switch (type) {
      case 'line':
        return (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey={xKey} stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
              itemStyle={{ color: '#f8fafc' }}
            />
            <Legend />
            {safeSeries.map((s, i) => (
              <Line 
                key={s.key} 
                type="monotone" 
                dataKey={s.key} 
                stroke={s.color || COLORS[i % COLORS.length]} 
                name={s.name || s.key}
                strokeWidth={2}
                dot={{ r: 4, fill: '#0f172a', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        );
      case 'bar':
        return (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey={xKey} stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            />
            <Legend />
            {safeSeries.map((s, i) => (
              <Bar 
                key={s.key} 
                dataKey={s.key} 
                fill={s.color || COLORS[i % COLORS.length]} 
                name={s.name || s.key}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        );
      case 'area':
        return (
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey={xKey} stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
            />
            <Legend />
            {safeSeries.map((s, i) => (
              <Area 
                key={s.key} 
                type="monotone" 
                dataKey={s.key} 
                stroke={s.color || COLORS[i % COLORS.length]} 
                fill={s.color || COLORS[i % COLORS.length]} 
                fillOpacity={0.3}
                name={s.name || s.key}
              />
            ))}
          </AreaChart>
        );
      case 'pie':
        const pieKey = safeSeries.length > 0 ? safeSeries[0].key : (Object.keys(data[0]).find(k => k !== xKey) || 'value');
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(2)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey={pieKey}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
            />
            <Legend />
          </PieChart>
        );
      case 'scatter':
        return (
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis type="number" dataKey={xKey} name={xKey} stroke="#94a3b8" fontSize={12} />
            <YAxis type="number" stroke="#94a3b8" fontSize={12} />
            <ZAxis type="number" range={[60, 400]} />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
            />
            <Legend />
            {safeSeries.map((s, i) => (
              <Scatter 
                key={s.key} 
                name={s.name || s.key} 
                data={data} 
                fill={s.color || COLORS[i % COLORS.length]} 
                line={s.key === 'reg' || s.key === 'line'} 
                shape={s.key === 'reg' || s.key === 'line' ? "diamond" : "circle"}
              />
            ))}
          </ScatterChart>
        );
      case 'radar':
        return (
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey={xKey} tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 'auto']} tick={{ fill: '#94a3b8', fontSize: 10 }} />
            {safeSeries.map((s, i) => (
              <Radar
                key={s.key}
                name={s.name || s.key}
                dataKey={s.key}
                stroke={s.color || COLORS[i % COLORS.length]}
                fill={s.color || COLORS[i % COLORS.length]}
                fillOpacity={0.4}
              />
            ))}
            <Legend />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
            />
          </RadarChart>
        );
      case 'composed':
        return (
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey={xKey} stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
            />
            <Legend />
            {safeSeries.map((s, i) => {
              const type = s.type || 'bar';
              const color = s.color || COLORS[i % COLORS.length];
              const uniqueKey = `${s.key}-${i}-${type}`;
              const restProps = {
                dataKey: s.key,
                name: s.name || s.key,
                fill: color,
                stroke: color,
              };
              
              if (type === 'line') return <Line key={uniqueKey} {...restProps} type="monotone" strokeWidth={2} dot={{r: 4}} />;
              if (type === 'area') return <Area key={uniqueKey} {...restProps} type="monotone" fillOpacity={0.3} />;
              if (type === 'scatter') return <Scatter key={uniqueKey} {...restProps} />;
              return <Bar key={uniqueKey} {...restProps} radius={[4, 4, 0, 0]} />;
            })}
          </ComposedChart>
        );
      case '3d':
        return (
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black/20 rounded-xl border border-white/5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.1)_0%,transparent_70%)]" />
            <motion.div 
              animate={{ 
                rotateY: [0, 360],
                rotateX: [0, 10, 0, -10, 0],
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-64 h-64"
            >
              {data.map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 border border-neon-cyan/30 rounded-lg flex items-center justify-center bg-neon-cyan/5"
                  style={{
                    transform: `translateZ(${i * 40 - (data.length * 20)}px) rotateZ(${i * (360 / data.length)}deg)`,
                    backfaceVisibility: 'hidden',
                  }}
                >
                  <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-tighter">
                    {item.name || item.label}
                    <div className="text-xl font-bold">{item.value || item.count}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                Reality Synthesis Engine v.Inf
              </div>
              <div className="flex gap-1">
                {[1, 2, 3].map(n => (
                  <div key={n} className="w-1 h-4 bg-neon-cyan/20 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ height: ['20%', '100%', '20%'] }}
                      transition={{ duration: 1, repeat: Infinity, delay: n * 0.2 }}
                      className="w-full bg-neon-cyan"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-full text-red-400 font-mono text-xs">
            [TYPE GRAPHIQUE NON SUPPORTÉ: {type}]
          </div>
        );
    }
    } catch (e) {
      console.error("Chart Render Error:", e);
      return <div className="text-red-500 text-xs">Chart Error: {(e as any).message}</div>;
    }
  };

  return (
    <div className="w-full h-[300px] bg-omega-panel/50 border border-omega-border rounded-xl p-4 my-6 shadow-lg backdrop-blur-sm">
      {title && (
        <h4 className="text-sm font-bold text-omega-accent uppercase tracking-widest mb-4 text-center">
          {title}
        </h4>
      )}
      <ResponsiveContainer width="99%" height={300}>
        {renderChart() || <div>Invalid Chart Type</div>}
      </ResponsiveContainer>
    </div>
  );
}
