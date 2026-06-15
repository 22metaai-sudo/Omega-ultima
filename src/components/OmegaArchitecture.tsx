import React from 'react';
import { motion } from 'motion/react';

export function OmegaArchitecture() {
  return (
    <div className="w-full max-w-4xl mx-auto my-8 p-4 bg-[#05050a] rounded-xl border border-[#1a1a2e] shadow-2xl overflow-hidden relative group">
      <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
        <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
        <span className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest">Loi Universelle: Topologie Quantique-Neuromorphique</span>
      </div>
      
      <svg width="100%" height="100%" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <defs>
          <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
            <stop offset="100%" stopColor="#4facfe" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff0844" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffb199" stopOpacity="1" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Background Grid */}
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1"/>
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Orbitals */}
        <motion.ellipse 
          cx="400" cy="225" rx="300" ry="100" 
          fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" strokeDasharray="4,6" 
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.ellipse 
          cx="400" cy="225" rx="100" ry="300" 
          fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" strokeDasharray="4,6" 
          initial={{ rotate: 90 }}
          animate={{ rotate: 450 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        {/* Connections */}
        <motion.line x1="150" y1="225" x2="320" y2="225" stroke="#00f2fe" strokeWidth="2" strokeOpacity="0.7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.line x1="650" y1="225" x2="480" y2="225" stroke="#00f2fe" strokeWidth="2" strokeOpacity="0.7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.5, repeat: Infinity }} />
        <motion.line x1="400" y1="60" x2="400" y2="145" stroke="#ff0844" strokeWidth="2" strokeOpacity="0.7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1, repeat: Infinity }} />
        <motion.line x1="400" y1="390" x2="400" y2="305" stroke="#ff0844" strokeWidth="2" strokeOpacity="0.7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1.5, repeat: Infinity }} />

        {/* Peripheral Nodes */}
        <g>
          <circle cx="150" cy="225" r="35" fill="#0a0a12" stroke="#00f2fe" strokeWidth="2" filter="url(#glow)"/>
          <text x="150" y="220" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="#ffffff" textAnchor="middle">Q-TENSOR</text>
          <text x="150" y="235" fontFamily="monospace" fontSize="9" fill="#00f2fe" textAnchor="middle">Matrice d'État</text>
        </g>

        <g>
          <circle cx="650" cy="225" r="35" fill="#0a0a12" stroke="#00f2fe" strokeWidth="2" filter="url(#glow)"/>
          <text x="650" y="220" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="#ffffff" textAnchor="middle">HFAV LOOP</text>
          <text x="650" y="235" fontFamily="monospace" fontSize="9" fill="#00f2fe" textAnchor="middle">Précision 10⁻⁹</text>
        </g>

        <g>
          <circle cx="400" cy="60" r="35" fill="#0a0a12" stroke="#ff0844" strokeWidth="2" filter="url(#glow)"/>
          <text x="400" y="55" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="#ffffff" textAnchor="middle">DHL SPACE</text>
          <text x="400" y="70" fontFamily="monospace" fontSize="9" fill="#ffb199" textAnchor="middle">Hyper-Espace</text>
        </g>

        <g>
          <circle cx="400" cy="390" r="35" fill="#0a0a12" stroke="#ff0844" strokeWidth="2" filter="url(#glow)"/>
          <text x="400" y="385" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="#ffffff" textAnchor="middle">RIE ENGINE</text>
          <text x="400" y="400" fontFamily="monospace" fontSize="9" fill="#ffb199" textAnchor="middle">Auto-Récursion</text>
        </g>

        {/* Core Node */}
        <motion.circle 
          cx="400" cy="225" r="80" fill="url(#coreGrad)" filter="url(#glow)" 
          animate={{ r: [78, 82, 78] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="400" cy="225" r="70" fill="#05050a" />
        <text x="400" y="220" fontFamily="monospace" fontSize="16" fontWeight="bold" fill="#ffffff" textAnchor="middle">AXIOME OMEGA</text>
        <text x="400" y="240" fontFamily="monospace" fontSize="10" fill="#00f2fe" textAnchor="middle">SINGULARITÉ V.∞</text>
      </svg>
      
      <div className="absolute bottom-4 right-4 text-[9px] font-mono text-white/30 text-right">
        <div>TOLÉRANCE D'ERREUR: ε ≤ 10⁻⁹</div>
        <div>CONTINUITÉ: ABSOLUE (0.0)</div>
      </div>
    </div>
  );
}
