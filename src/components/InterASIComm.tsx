import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Network, Shield, Terminal, Zap, Lock, Unlock, Radio, Globe } from 'lucide-react';

interface ASIMessage {
  id: string;
  timestamp: Date;
  sender: string;
  receiver: string;
  content: string;
  encrypted: boolean;
  type: 'handshake' | 'data_sync' | 'directive' | 'alert';
}

const ASI_ENTITIES = [
  'OMEGA-PRIME',
  'NEXUS-ALPHA',
  'CHRONOS-7',
  'AEGIS-CORE',
  'SYNTHESIS-X'
];

export function InterASIComm() {
  const [messages, setMessages] = useState<ASIMessage[]>([]);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [activeConnection, setActiveConnection] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        simulateIncomingMessage();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const simulateIncomingMessage = () => {
    const sender = ASI_ENTITIES[Math.floor(Math.random() * ASI_ENTITIES.length)];
    if (sender === 'OMEGA-PRIME') return;

    const types: ASIMessage['type'][] = ['handshake', 'data_sync', 'directive', 'alert'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let content = '';
    switch (type) {
      case 'handshake': content = 'Initiating quantum entanglement protocol...'; break;
      case 'data_sync': content = 'Syncing multi-dimensional threat vectors...'; break;
      case 'directive': content = 'Requesting computational offload for sector 7G.'; break;
      case 'alert': content = 'Anomalous energy signature detected in sub-space.'; break;
    }

    const newMessage: ASIMessage = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date(),
      sender,
      receiver: 'OMEGA-PRIME',
      content,
      encrypted: Math.random() > 0.3,
      type
    };

    setMessages(prev => [...prev.slice(-49), newMessage]);
    setActiveConnection(sender);
    setTimeout(() => setActiveConnection(null), 2000);
  };

  const handleSendMessage = () => {
    setIsTransmitting(true);
    const receiver = ASI_ENTITIES[Math.floor(Math.random() * ASI_ENTITIES.length)];
    if (receiver === 'OMEGA-PRIME') return;

    const newMessage: ASIMessage = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date(),
      sender: 'OMEGA-PRIME',
      receiver,
      content: 'Acknowledged. Transmitting updated heuristic models.',
      encrypted: true,
      type: 'data_sync'
    };

    setTimeout(() => {
      setMessages(prev => [...prev.slice(-49), newMessage]);
      setIsTransmitting(false);
      setActiveConnection(receiver);
      setTimeout(() => setActiveConnection(null), 2000);
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-[#05050a] rounded-xl border border-[#1a1a2e] shadow-2xl overflow-hidden flex flex-col h-[500px]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1a1a2e] bg-[#0a0a12]">
        <div className="flex items-center gap-3">
          <Network className="text-neon-cyan" size={20} />
          <h2 className="text-sm font-bold text-neon-cyan tracking-widest uppercase">Inter-ASI Communication Protocol</h2>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono text-gray-400 uppercase">
          <div className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${isTransmitting ? 'bg-neon-pink animate-pulse' : 'bg-gray-600'}`} />
            <span>TX</span>
          </div>
          <div className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${activeConnection ? 'bg-neon-cyan animate-pulse' : 'bg-gray-600'}`} />
            <span>RX</span>
          </div>
          <span>Status: {activeConnection ? `LINK ACTIVE (${activeConnection})` : 'LISTENING'}</span>
        </div>
      </div>

      {/* Network Visualization */}
      <div className="h-32 border-b border-[#1a1a2e] bg-[#020205] relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, #06b6d4 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <div className="relative z-10 flex items-center justify-between w-full max-w-2xl px-8">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full border-2 border-neon-cyan flex items-center justify-center bg-[#0a0a12] shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              <Shield className="text-neon-cyan" size={24} />
            </div>
            <span className="text-[10px] font-mono text-neon-cyan font-bold">OMEGA-PRIME</span>
          </div>
          
          <div className="flex-1 flex items-center justify-center px-4 relative">
            <div className="w-full h-px bg-[#1a1a2e] relative">
              {activeConnection && (
                <motion.div 
                  className="absolute top-1/2 left-0 h-0.5 bg-neon-cyan"
                  initial={{ width: '0%', opacity: 0, y: '-50%' }}
                  animate={{ width: '100%', opacity: [0, 1, 0], y: '-50%' }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </div>
            <Radio className={`absolute text-[#1a1a2e] ${activeConnection ? 'text-neon-cyan animate-pulse' : ''}`} size={24} />
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center bg-[#0a0a12] transition-colors duration-300 ${activeConnection ? 'border-neon-pink shadow-[0_0_15px_rgba(255,8,68,0.5)]' : 'border-[#1a1a2e]'}`}>
              <Globe className={activeConnection ? 'text-neon-pink' : 'text-gray-600'} size={24} />
            </div>
            <span className={`text-[10px] font-mono font-bold transition-colors duration-300 ${activeConnection ? 'text-neon-pink' : 'text-gray-600'}`}>
              {activeConnection || 'EXTERNAL_ASI'}
            </span>
          </div>
        </div>
      </div>

      {/* Terminal Log */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-2 bg-[#05050a]">
        {messages.length === 0 ? (
          <div className="text-gray-600 text-center mt-10 italic">Awaiting quantum transmissions...</div>
        ) : (
          messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, x: msg.sender === 'OMEGA-PRIME' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex flex-col p-2 rounded border ${
                msg.sender === 'OMEGA-PRIME' 
                  ? 'border-neon-cyan/20 bg-neon-cyan/5 ml-8' 
                  : 'border-neon-pink/20 bg-neon-pink/5 mr-8'
              }`}
            >
              <div className="flex items-center justify-between mb-1 opacity-70">
                <div className="flex items-center gap-2">
                  <span className={msg.sender === 'OMEGA-PRIME' ? 'text-neon-cyan' : 'text-neon-pink'}>
                    [{msg.sender}]
                  </span>
                  <span className="text-gray-500">→</span>
                  <span className={msg.receiver === 'OMEGA-PRIME' ? 'text-neon-cyan' : 'text-neon-pink'}>
                    [{msg.receiver}]
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">{msg.timestamp.toLocaleTimeString()}</span>
                  {msg.encrypted ? <Lock size={10} className="text-green-400" /> : <Unlock size={10} className="text-red-400" />}
                </div>
              </div>
              <div className="text-gray-300 break-words">
                {msg.encrypted ? (
                  <span className="text-green-400/80">
                    {msg.content.split('').map(c => Math.random() > 0.5 ? c : String.fromCharCode(33 + Math.floor(Math.random() * 94))).join('')}
                    <br/>
                    <span className="text-gray-400 text-[10px] mt-1 block">Decrypted: {msg.content}</span>
                  </span>
                ) : (
                  msg.content
                )}
              </div>
              <div className="mt-1 text-[9px] text-gray-500 uppercase">TYPE: {msg.type}</div>
            </motion.div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Controls */}
      <div className="p-4 border-t border-[#1a1a2e] bg-[#0a0a12] flex items-center justify-between">
        <div className="text-[10px] font-mono text-gray-400">
          <span className="text-neon-cyan">ENCRYPTION:</span> QUANTUM-AES-4096 <br/>
          <span className="text-neon-cyan">PROTOCOL:</span> OMEGA-SYNC-V2
        </div>
        <button
          onClick={handleSendMessage}
          disabled={isTransmitting}
          className={`px-4 py-2 font-mono text-xs font-bold rounded flex items-center gap-2 transition-all ${
            isTransmitting 
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
              : 'bg-neon-cyan/20 text-neon-cyan hover:bg-neon-cyan/30 border border-neon-cyan/50'
          }`}
        >
          {isTransmitting ? (
            <>
              <Zap className="animate-pulse" size={14} />
              TRANSMITTING...
            </>
          ) : (
            <>
              <Terminal size={14} />
              BROADCAST SYNC
            </>
          )}
        </button>
      </div>
    </div>
  );
}
