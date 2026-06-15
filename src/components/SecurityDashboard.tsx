import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Unlock, AlertTriangle, Activity, Eye, Key, Fingerprint } from 'lucide-react';
import { SecurityService, SecurityEvent, SecurityLevel } from '../services/securityService';

export function SecurityDashboard() {
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [isEncrypted, setIsEncrypted] = useState(true);
  const [mfaActive, setMfaActive] = useState(false);
  const [mfaCode, setMfaCode] = useState('');

  useEffect(() => {
    setEvents(SecurityService.getEvents());
    const handleUpdate = (e: any) => {
      setEvents(prev => [e.detail, ...prev].slice(0, 50));
    };
    window.addEventListener('omega-security-update', handleUpdate);
    return () => window.removeEventListener('omega-security-update', handleUpdate);
  }, []);

  const handleMfaSubmit = () => {
    if (SecurityService.verifyMFA(mfaCode)) {
      SecurityService.logEvent({
        type: 'ACCESS_GRANTED',
        severity: SecurityLevel.LOW,
        details: 'MFA Validé avec succès.',
        origin: 'SECURITY_DASHBOARD'
      });
      setMfaActive(false);
      setMfaCode('');
    } else {
      SecurityService.logEvent({
        type: 'ACCESS_DENIED',
        severity: SecurityLevel.MEDIUM,
        details: 'Échec de validation MFA.',
        origin: 'SECURITY_DASHBOARD'
      });
    }
  };

  return (
    <div className="bg-black/80 border border-neon-cyan/30 rounded-xl p-4 h-full flex flex-col gap-4 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Shield className="text-neon-cyan" size={18} />
          <h2 className="text-sm font-black uppercase tracking-widest text-white">SÉCURITÉ MULTI-COUCHES</h2>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsEncrypted(!isEncrypted)}
            className={`p-1.5 rounded border transition-all ${isEncrypted ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/10' : 'border-white/20 text-white/40'}`}
          >
            {isEncrypted ? <Lock size={14} /> : <Unlock size={14} />}
          </button>
          <button 
            onClick={() => setMfaActive(true)}
            className="p-1.5 rounded border border-neon-gold text-neon-gold bg-neon-gold/10 hover:bg-neon-gold/20 transition-all"
          >
            <Fingerprint size={14} />
          </button>
        </div>
      </div>

      {/* MFA Modal Overlay */}
      <AnimatePresence>
        {mfaActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/90 flex items-center justify-center p-6 rounded-xl"
          >
            <div className="bg-omega-panel border border-neon-gold p-6 rounded-lg w-full max-w-xs flex flex-col gap-4 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
              <div className="flex items-center gap-2 text-neon-gold">
                <Key size={20} />
                <span className="text-xs font-bold uppercase tracking-widest">DÉFI MFA REQUIS</span>
              </div>
              <p className="text-[10px] text-white/60 font-mono">
                Entrez le code de synchronisation temporelle (Minutes actuelles : {new Date().getMinutes().toString().padStart(2, '0')})
              </p>
              <input 
                type="text"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                placeholder="000000"
                className="bg-black border border-white/20 rounded p-2 text-center text-xl font-mono tracking-[0.5em] text-neon-gold outline-none focus:border-neon-gold"
              />
              <div className="flex gap-2">
                <button 
                  onClick={() => setMfaActive(false)}
                  className="flex-1 py-2 text-[10px] font-bold uppercase border border-white/10 text-white/40 hover:bg-white/5 rounded"
                >
                  ANNULER
                </button>
                <button 
                  onClick={handleMfaSubmit}
                  className="flex-1 py-2 text-[10px] font-bold uppercase bg-neon-gold text-black rounded hover:bg-yellow-500"
                >
                  VALIDER
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 space-y-2">
        {events.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-white/20 gap-2">
            <Eye size={32} />
            <span className="text-[10px] font-mono uppercase tracking-widest">Surveillance Active...</span>
          </div>
        )}
        {events.map(event => (
          <motion.div 
            key={event.id}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`p-2 rounded border text-[9px] font-mono flex flex-col gap-1 ${
              event.type === 'INTRUSION_ATTEMPT' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
              event.type === 'ACCESS_GRANTED' ? 'bg-green-500/10 border-green-500/30 text-green-400' :
              'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="font-bold">{event.type}</span>
              <span className="opacity-40">{new Date(event.timestamp).toLocaleTimeString()}</span>
            </div>
            <div className="opacity-80">{event.details}</div>
            <div className="text-[8px] opacity-40 uppercase tracking-tighter">ORIGIN: {event.origin}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 mt-auto">
        <div className="bg-white/5 p-2 rounded border border-white/10">
          <div className="text-[8px] text-white/30 uppercase mb-1">IDS Status</div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-mono text-green-400">NOMINAL</span>
          </div>
        </div>
        <div className="bg-white/5 p-2 rounded border border-white/10">
          <div className="text-[8px] text-white/30 uppercase mb-1">Encryption</div>
          <div className="text-[10px] font-mono text-neon-cyan">AES-256-GCM</div>
        </div>
      </div>
    </div>
  );
}
