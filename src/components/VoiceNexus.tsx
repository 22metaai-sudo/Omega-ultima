import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Mic, MicOff, Radio, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VoiceNexusProps {
  onCommand: (command: string) => void;
  isProcessing: boolean;
}

export const VoiceNexus: React.FC<VoiceNexusProps> = ({ onCommand, isProcessing }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const isListeningRef = useRef(false);
  const lastProcessedRef = useRef<number>(0);
  const onCommandRef = useRef(onCommand);

  useEffect(() => {
    onCommandRef.current = onCommand;
  }, [onCommand]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'fr-FR';

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);

        if (event.results[event.results.length - 1].isFinal) {
          const finalCommand = event.results[event.results.length - 1][0].transcript.trim();
          const now = Date.now();
          
          // Prevent multiple submissions within 2 seconds
          if (finalCommand.length > 2 && (now - lastProcessedRef.current > 2000)) {
            lastProcessedRef.current = now;
            onCommandRef.current(finalCommand);
            setTranscript('');
          }
        }
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'no-speech') return;
        console.error('Speech recognition error:', event.error);
        setError(event.error);
        setIsListening(false);
        isListeningRef.current = false;
      };

      recognition.onend = () => {
        if (isListeningRef.current) {
          try {
            recognition.start();
          } catch (e) {
            console.error('Failed to restart recognition:', e);
          }
        }
      };

      recognitionRef.current = recognition;
    } else {
      setError('Speech recognition not supported in this browser.');
    }

    return () => {
      if (recognitionRef.current) {
        isListeningRef.current = false;
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleListening = () => {
    if (isListening) {
      isListeningRef.current = false;
      recognitionRef.current?.stop();
      setIsListening(false);
      setTranscript('');
    } else {
      setError(null);
      try {
        isListeningRef.current = true;
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error('Failed to start recognition:', e);
        isListeningRef.current = false;
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 bg-black/60 border border-neon-cyan/20 rounded-2xl backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,255,0.1)]">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${isListening ? 'bg-neon-cyan/20 animate-pulse' : 'bg-white/5'}`}>
            <Radio className={isListening ? 'text-neon-cyan' : 'text-gray-500'} size={18} />
          </div>
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Nexus Voice Link</h4>
            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
              {isListening ? 'Écoute active...' : 'Lien vocal inactif'}
            </p>
          </div>
        </div>

        <button
          onClick={toggleListening}
          disabled={isProcessing}
          className={`relative group p-4 rounded-full transition-all duration-500 ${
            isListening 
              ? 'bg-red-500/20 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]' 
              : 'bg-neon-cyan/10 border border-neon-cyan/40 hover:border-neon-cyan shadow-[0_0_15px_rgba(0,255,255,0.2)]'
          }`}
        >
          {isListening ? (
            <MicOff className="text-red-500 group-hover:scale-110 transition-transform" size={24} />
          ) : (
            <Mic className="text-neon-cyan group-hover:scale-110 transition-transform" size={24} />
          )}
          
          {isListening && (
            <motion.div
              layoutId="voice-ring"
              className="absolute -inset-1 rounded-full border-2 border-red-500/50"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isListening && transcript && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="w-full p-3 bg-white/5 rounded-lg border border-white/10"
          >
            <p className="text-sm font-mono text-neon-cyan italic leading-relaxed">
              <span className="text-gray-500 mr-2">"</span>
              {transcript}
              <span className="text-gray-500 ml-2">"</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="text-[10px] text-red-500 font-mono uppercase text-center">
          Erreur: {error}
        </div>
      )}

      <div className="flex gap-1 w-full h-1 items-center justify-center">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className={`w-1 rounded-full ${isListening ? 'bg-neon-cyan' : 'bg-gray-800'}`}
            animate={isListening ? {
              height: [4, Math.random() * 16 + 4, 4],
            } : { height: 4 }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              delay: i * 0.05
            }}
          />
        ))}
      </div>
    </div>
  );
};
