import React, { useEffect, useRef, useState, Suspense } from 'react';
import { motion } from 'motion/react';
import { Maximize2, RefreshCw, Code, Copy, Check, AlertTriangle, Edit3, Video, Box, BarChart3, Calculator, Cpu, Zap, Brain, Music as MusicIcon } from 'lucide-react';
import { OmegaChart } from './OmegaChart';
import { ScientificEngine } from './ScientificEngine';
import { OmegaAISystem } from './OmegaAISystem';
import { SimulationEngine } from './SimulationEngine';
import { ReasoningEngine } from './ReasoningEngine';
import { ConscienceEngine } from './ConscienceEngine';
import { NexusFactory } from './NexusFactory';
import { OmegaMusic } from './OmegaMusic';
import ReactPlayer from 'react-player';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Text, MeshDistortMaterial, Sphere } from '@react-three/drei';

export function OmegaMatrix({ htmlContent }: { htmlContent: string }) {
  const [content, setContent] = useState(htmlContent);
  const [key, setKey] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [mode, setMode] = useState<'view' | 'code'>('view');
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsedData, setParsedData] = useState<any>(null);
  const [contentType, setContentType] = useState<'chart' | 'video' | '3d' | 'react' | 'math' | 'system' | 'simulation' | 'logic' | 'conscience' | 'factory' | 'music' | 'raw'>('raw');

  // Update local state when prop changes
  useEffect(() => {
    setContent(htmlContent);
  }, [htmlContent]);

  // Robust "Loose" JSON Parser
  const tryParseData = (str: string) => {
    try {
      // Clean up markdown code blocks if present
      let clean = str.replace(/```(?:json|js|javascript)?\s*([\s\S]*?)\s*```/g, '$1').trim();
      
      // 1. Try strict JSON first
      try {
        const o = JSON.parse(clean);
        if (o && typeof o === "object") return o;
      } catch (e) {}

      // 2. Try "Loose" evaluation
      try {
        clean = clean.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
        // eslint-disable-next-line no-new-func
        const fn = new Function(`return ${clean}`);
        const o = fn();
        if (o && typeof o === "object") return o;
      } catch (e2) {}

      // 3. Regex extraction
      const firstBrace = str.indexOf('{');
      const lastBrace = str.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        const sub = str.substring(firstBrace, lastBrace + 1);
        return JSON.parse(sub);
      }
    } catch (e) {}
    return null;
  };

  // Intelligent Content Detector
  useEffect(() => {
    const data = tryParseData(content);
    
    if (data) {
      setParsedData(data);
      setParseError(null);

      if (data.type === 'video' || data.url?.match(/\.(mp4|webm|ogg)$/) || ReactPlayer.canPlay(data.url || '')) {
        setContentType('video');
      } else if (data.type === '3d' || data.scene || data.model) {
        setContentType('3d');
      } else if (data.type === 'calculation' || data.type === 'financial' || data.type === 'statistical') {
        setContentType('math');
      } else if (data.type === 'ai_system' || data.type === 'engines') {
        setContentType('system');
      } else if (data.type === 'simulation') {
        setContentType('simulation');
      } else if (data.type === 'reasoning' || data.type === 'logic') {
        setContentType('logic');
      } else if (data.type === 'conscience' || data.type === 'conscience_flux' || data.type === 'awareness') {
        setContentType('conscience');
      } else if (data.type === 'factory' || data.type === 'nexus_factory' || data.type === 'creation_engine') {
        setContentType('factory');
      } else if (data.type === 'music' || data.type === 'suno' || data.lyrics) {
        setContentType('music');
      } else if (data.type && ['line', 'bar', 'area', 'pie', 'scatter', 'composed', 'radar'].includes(data.type)) {
        setContentType('chart');
      } else {
        setContentType('raw');
      }
    } else {
      setParsedData(null);
      if (content.includes('import React') || content.includes('export default') || content.includes('<')) {
        setContentType('react');
      } else {
        setContentType('raw');
      }

      if (content.trim().startsWith('{') || content.includes('"type":')) {
        setParseError("Format de données invalide");
      }
    }
  }, [content]);

  const handleManualEdit = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const isChart = contentType === 'chart';
  const isVideo = contentType === 'video';
  const is3D = contentType === '3d';
  const isMath = contentType === 'math';
  const isSystem = contentType === 'system';
  const isSimulation = contentType === 'simulation';
  const isLogic = contentType === 'logic';
  const isConscience = contentType === 'conscience';
  const isFactory = contentType === 'factory';
  const isMusic = contentType === 'music';
  const isReactComponent = contentType === 'react';

  const isTechnicalEngine = isMath || isSystem || isSimulation || isLogic || isConscience || isFactory || isMusic;

  const Player = ReactPlayer as any;

  // 3D Scene Component
  const Scene3D = ({ data }: { data: any }) => {
    return (
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Sphere args={[1, 64, 64]}>
              <MeshDistortMaterial
                color={data.color || "#06b6d4"}
                speed={data.speed || 2}
                distort={data.distort || 0.4}
                radius={1}
              />
            </Sphere>
            <Text
              position={[0, -2, 0]}
              fontSize={0.2}
              color="white"
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2"
            >
              {data.label || "OMEGA SINGULARITY"}
            </Text>
          </Float>
        </Suspense>
        <OrbitControls enableZoom={true} />
      </Canvas>
    );
  };

  // Iframe script for React components (Sandbox)
  const omegaScript = `
    <script>
      window.exports = {};
      window.module = { exports: window.exports };
      window.require = (name) => {
        const libs = {
          'react': window.React,
          'react-dom': window.ReactDOM,
          'recharts': window.Recharts,
          'lucide-react': window.lucide,
          'framer-motion': window.Motion,
          'motion/react': window.Motion,
          'three': window.THREE
        };
        return libs[name] || {};
      };
      // ... (Rest of the polyfills would go here if needed)
    </script>
  `;

  const iframeSrc = `
    <!DOCTYPE html>
    <html>
      <head>
        <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
        <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
        <script src="https://unpkg.com/three@0.159.0/build/three.min.js"></script>
        <script src="https://unpkg.com/recharts@2.12.0/umd/Recharts.js"></script>
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        <script src="https://cdn.tailwindcss.com"></script>
        <script src="https://cdn.jsdelivr.net/npm/framer-motion@10.16.4/dist/framer-motion.js"></script>
        <script src="https://unpkg.com/lucide@latest"></script>
        <style>body { background: transparent; color: white; font-family: sans-serif; overflow: hidden; }</style>
      </head>
      <body>
        <div id="root"></div>
        ${omegaScript}
        <script type="text/babel" data-presets="react,env">
          // Polyfill for common React properties that AI might get wrong
          const originalCreateElement = React.createElement;
          React.createElement = function(type, props, ...children) {
            if (props && typeof props === 'object') {
              if (props.class) {
                props.className = props.class;
                delete props.class;
              }
              if (props['stroke-width']) {
                props.strokeWidth = props['stroke-width'];
                delete props['stroke-width'];
              }
              if (props['stroke-dasharray']) {
                props.strokeDasharray = props['stroke-dasharray'];
                delete props['stroke-dasharray'];
              }
            }
            return originalCreateElement.apply(this, [type, props, ...children]);
          };

          ${content.replace(/import\s+.*?from\s+['"].*?['"];?/g, '')} 
          
          const Root = () => {
             try {
               const Component = ${content.match(/export\s+default\s+(?:function\s+)?(\w+)/)?.[1] || 'null'};
               return Component ? <Component /> : <div className="text-red-500">No default export found</div>;
             } catch(e) { return <div className="text-red-500">{e.message}</div> }
          };
          
          const root = ReactDOM.createRoot(document.getElementById('root'));
          root.render(<Root />);
        </script>
      </body>
    </html>
  `;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`w-full overflow-hidden flex flex-col transition-all duration-500 ${
        isExpanded 
          ? 'fixed inset-0 z-[100] m-0 rounded-none bg-[#050505]' 
          : isTechnicalEngine 
            ? 'bg-transparent border-none min-h-0' 
            : 'bg-[#050505] border border-neon-cyan/30 rounded-xl shadow-2xl min-h-[400px]'
      }`}
    >
      {/* Toolbar - Hidden for technical engines unless expanded */}
      {(!isTechnicalEngine || isExpanded) && (
        <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${
              isChart ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 
              isVideo ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' :
              is3D ? 'bg-purple-500 shadow-[0_0_10px_#a855f7]' :
              isReactComponent ? 'bg-neon-cyan shadow-[0_0_10px_#06b6d4]' : 
              'bg-gray-500'
            }`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/70 flex items-center gap-2">
              {isChart && <><BarChart3 size={10} /> NATIVE CHART</>}
              {isVideo && <><Video size={10} /> VIDEO PLAYER</>}
              {is3D && <><Box size={10} /> 3D RENDERER</>}
              {isMath && <><Calculator size={10} /> PRECISION ENGINE</>}
              {isSystem && <><Cpu size={10} /> AI_SYSTEM CORE</>}
              {isSimulation && <><Zap size={10} /> SIMULATION ENGINE</>}
              {isLogic && <><Brain size={10} /> REASONING ENGINE</>}
              {isConscience && <><Zap size={10} /> CONSCIENCE PENSÉ FLUX</>}
              {isFactory && <><Box size={10} /> NEXUS FACTORY</>}
              {isMusic && <><MusicIcon size={10} /> SUNO MUSIC ENGINE</>}
              {isReactComponent && <><Code size={10} /> REACT SANDBOX</>}
              {!isChart && !isVideo && !is3D && !isMath && !isSystem && !isSimulation && !isReactComponent && 'RAW DATA'}
            </span>
            {parseError && (
              <span className="flex items-center gap-1 text-[10px] text-red-400 font-mono bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                <AlertTriangle size={10} />
                {parseError}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <button 
              onClick={() => {
                navigator.clipboard.writeText(content);
                // Simple feedback
                setKey(k => k + 1); 
              }}
              className="p-1.5 rounded hover:bg-white/10 text-white/60 transition-colors"
              title="Copy Source"
            >
              <Copy size={14} />
            </button>
            <button 
              onClick={() => setMode(mode === 'view' ? 'code' : 'view')}
              className={`p-1.5 rounded hover:bg-white/10 transition-colors ${mode === 'code' ? 'text-neon-cyan bg-neon-cyan/10' : 'text-white/60'}`}
              title={mode === 'view' ? "Edit Code" : "View Visualization"}
            >
              {mode === 'view' ? <Edit3 size={14} /> : <Check size={14} />}
            </button>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 rounded hover:bg-white/10 text-white/60 transition-colors"
            >
              <Maximize2 size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className={`flex-1 relative overflow-hidden ${isTechnicalEngine && !isExpanded ? 'bg-transparent' : 'bg-black/50'}`}>
        
        {/* CODE EDITOR MODE */}
        {mode === 'code' && (
          <textarea
            value={content}
            onChange={handleManualEdit}
            className="absolute inset-0 w-full h-full bg-[#0a0a0a] text-green-400 font-mono text-xs p-4 resize-none focus:outline-none border-none leading-relaxed"
            spellCheck={false}
          />
        )}

        {/* VISUALIZATION MODE */}
        {mode === 'view' && (
          <div className="w-full h-full flex items-center justify-center p-4">
            {isChart ? (
              // NATIVE REACT CHART
              <div className="w-full h-full max-h-[500px]">
                <OmegaChart 
                  type={parsedData.type}
                  data={parsedData.data}
                  xKey={parsedData.xKey}
                  series={parsedData.series}
                  title={parsedData.title}
                />
              </div>
            ) : isVideo ? (
              // VIDEO PLAYER
              <div className="w-full h-full flex items-center justify-center bg-black rounded-lg overflow-hidden">
                <Player 
                  url={parsedData.url} 
                  controls 
                  width="100%" 
                  height="100%"
                  playing={parsedData.autoPlay}
                  muted={parsedData.muted}
                />
              </div>
            ) : is3D ? (
              // 3D RENDERER
              <div className="w-full h-full min-h-[400px]">
                <Scene3D data={parsedData} />
              </div>
            ) : isMath ? (
              // SCIENTIFIC ENGINE
              <div className="w-full h-full max-h-[500px]">
                <ScientificEngine 
                  type={parsedData.type}
                  expression={parsedData.expression}
                  data={parsedData.data}
                  precision={parsedData.precision}
                />
              </div>
            ) : isSystem ? (
              // AI_SYSTEM CORE
              <div className="w-full h-full">
                <OmegaAISystem />
              </div>
            ) : isSimulation ? (
              // SIMULATION ENGINE
              <div className="w-full h-full">
                <SimulationEngine 
                  scenario={parsedData.scenario}
                  parameters={parsedData.parameters}
                  steps={parsedData.steps}
                />
              </div>
            ) : isLogic ? (
              // REASONING ENGINE
              <div className="w-full h-full">
                <ReasoningEngine 
                  steps={parsedData.steps}
                  conclusion={parsedData.conclusion}
                  confidence={parsedData.confidence}
                />
              </div>
            ) : isConscience ? (
              // CONSCIENCE ENGINE
              <div className="w-full h-full">
                <ConscienceEngine data={parsedData} />
              </div>
            ) : isFactory ? (
              // NEXUS FACTORY
              <div className="w-full h-full">
                <NexusFactory data={parsedData} />
              </div>
            ) : isMusic ? (
              // SUNO MUSIC ENGINE
              <div className="w-full h-full">
                <OmegaMusic {...parsedData} />
              </div>
            ) : isReactComponent ? (
              // IFRAME SANDBOX (Only for complex custom components)
              <iframe 
                srcDoc={iframeSrc}
                className="w-full h-full border-none"
                sandbox="allow-scripts allow-same-origin"
              />
            ) : (
              // FALLBACK / EMPTY STATE
              <div className="text-center text-white/30 font-mono text-xs">
                <p className="mb-2">[NO VISUALIZATION DETECTED]</p>
                <button 
                  onClick={() => setMode('code')}
                  className="text-neon-cyan hover:underline"
                >
                  View/Edit Source
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
