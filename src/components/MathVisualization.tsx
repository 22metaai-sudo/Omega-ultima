import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, ScatterChart, Scatter
} from 'recharts';
import { motion } from 'motion/react';

interface VisualizationData {
  type: 'line' | 'area' | 'bar' | 'scatter';
  title: string;
  xAxis: string;
  yAxis: string;
  data: any[];
  description?: string;
}

interface MathVisualizationProps {
  data: VisualizationData;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-omega-bg/90 border border-omega-accent/50 p-3 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)] backdrop-blur-md">
        <p className="text-omega-accent font-mono text-xs mb-1 border-b border-omega-accent/20 pb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-omega-text text-xs font-mono">
            <span style={{ color: entry.color }}>{entry.name}: </span>
            {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function MathVisualization({ data }: MathVisualizationProps) {
  const renderChart = () => {
    const commonProps = {
      margin: { top: 10, right: 30, left: 0, bottom: 0 }
    };

    switch (data.type) {
      case 'line':
        return (
          <LineChart data={data.data} {...commonProps}>
            <defs>
              <linearGradient id="colorLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.8}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis 
              dataKey={data.xAxis} 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
              tickLine={{ stroke: '#333' }}
            />
            <YAxis 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
              tickLine={{ stroke: '#333' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '10px', fontFamily: 'monospace', fontSize: '10px' }}/>
            <Line 
              type="monotone" 
              dataKey={data.yAxis} 
              stroke="url(#colorLine)" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#000', stroke: '#06b6d4', strokeWidth: 2 }} 
              activeDot={{ r: 6, fill: '#06b6d4' }} 
              animationDuration={1500}
            />
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart data={data.data} {...commonProps}>
            <defs>
              <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis 
              dataKey={data.xAxis} 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
            />
            <YAxis 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '10px', fontFamily: 'monospace', fontSize: '10px' }}/>
            <Area 
              type="monotone" 
              dataKey={data.yAxis} 
              stroke="#06b6d4" 
              fillOpacity={1} 
              fill="url(#colorArea)" 
              animationDuration={1500}
            />
          </AreaChart>
        );
      case 'bar':
        return (
          <BarChart data={data.data} {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis 
              dataKey={data.xAxis} 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
            />
            <YAxis 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '10px', fontFamily: 'monospace', fontSize: '10px' }}/>
            <Bar 
              dataKey={data.yAxis} 
              fill="#06b6d4" 
              radius={[4, 4, 0, 0]}
              animationDuration={1500}
            />
          </BarChart>
        );
      case 'scatter':
        return (
          <ScatterChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis 
              type="number" 
              dataKey={data.xAxis} 
              name={data.xAxis} 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
            />
            <YAxis 
              type="number" 
              dataKey={data.yAxis} 
              name={data.yAxis} 
              stroke="#666" 
              tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }}
            />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '10px', fontFamily: 'monospace', fontSize: '10px' }}/>
            <Scatter 
              name={data.title} 
              data={data.data} 
              fill="#06b6d4" 
              shape="circle"
              animationDuration={1500}
            />
          </ScatterChart>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full my-6 bg-omega-panel/60 border border-omega-accent/30 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.1)] backdrop-blur-sm group hover:border-omega-accent/50 transition-colors"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-omega-accent/20 bg-white/5">
        <h3 className="text-omega-accent font-mono text-xs uppercase tracking-widest flex items-center gap-2 font-bold">
          <div className="w-2 h-2 bg-omega-accent rounded-full animate-pulse shadow-[0_0_10px_#06b6d4]" />
          {data.title}
        </h3>
        <div className="flex items-center gap-2">
           <span className="text-[9px] text-omega-accent/40 font-mono uppercase tracking-wider">V.INFINITY RENDER</span>
           <div className="flex gap-0.5">
             <div className="w-1 h-1 bg-omega-accent/30 rounded-full" />
             <div className="w-1 h-1 bg-omega-accent/30 rounded-full" />
             <div className="w-1 h-1 bg-omega-accent/30 rounded-full" />
           </div>
        </div>
      </div>
      
      <div className="h-[350px] w-full p-4 relative">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
        <ResponsiveContainer width="100%" height="100%">
          {renderChart() || <div className="flex items-center justify-center h-full text-omega-accent/50 font-mono text-xs">Graphique non supporté</div>}
        </ResponsiveContainer>
      </div>
      
      {data.description && (
        <div className="px-4 py-3 border-t border-omega-accent/20 bg-omega-accent/5">
          <p className="text-xs text-omega-accent/80 font-mono leading-relaxed border-l-2 border-omega-accent/50 pl-3">
            <span className="text-omega-accent font-bold mr-2">ANALYSE :</span>
            {data.description}
          </p>
        </div>
      )}
    </motion.div>
  );
}
