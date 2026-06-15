import React, { useState, useEffect } from 'react';
import { Play, Terminal, CheckCircle, AlertTriangle } from 'lucide-react';

interface CodeExecutorProps {
  code: string;
  language?: string;
}

export function CodeExecutor({ code, language = 'javascript' }: CodeExecutorProps) {
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState(false);

  const executeCode = async () => {
    setIsExecuting(true);
    setOutput('');
    setError('');

    try {
      // Create a safe-ish environment for evaluation
      const logs: string[] = [];
      const originalConsoleLog = console.log;
      const originalConsoleError = console.error;
      
      const mockConsole = {
        log: (...args: any[]) => {
          logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' '));
        },
        error: (...args: any[]) => {
          logs.push('[ERROR] ' + args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' '));
        }
      };

      // Wrap code to capture returns and use mock console
      const wrappedCode = `
        return (async function() {
          const console = mockConsole;
          try {
            ${code}
          } catch (e) {
            throw e;
          }
        })();
      `;

      const fn = new Function('mockConsole', wrappedCode);
      const result = await fn(mockConsole);
      
      if (result !== undefined) {
        logs.push('Return: ' + (typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result)));
      }

      setOutput(logs.join('\n') || 'Execution completed with no output.');
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="my-4 border border-neon-cyan/30 rounded-xl overflow-hidden bg-black/60 shadow-lg">
      <div className="flex items-center justify-between px-4 py-2 bg-neon-cyan/10 border-b border-neon-cyan/20">
        <div className="flex items-center gap-2 text-neon-cyan font-mono text-xs uppercase tracking-widest">
          <Terminal size={14} />
          <span>Omega Executor ({language})</span>
        </div>
        <button 
          onClick={executeCode}
          disabled={isExecuting}
          className="flex items-center gap-2 px-3 py-1 bg-neon-cyan/20 hover:bg-neon-cyan/30 text-neon-cyan rounded-md transition-colors text-xs font-bold uppercase"
        >
          <Play size={12} />
          {isExecuting ? 'Exécution...' : 'Exécuter'}
        </button>
      </div>
      
      <div className="p-4 overflow-x-auto">
        <pre className="text-xs font-mono text-white/80 whitespace-pre-wrap">
          {code}
        </pre>
      </div>

      {(output || error) && (
        <div className="border-t border-white/10 p-4 bg-black/80">
          <div className="text-[10px] text-white/40 uppercase tracking-widest mb-2 flex items-center gap-2">
            {error ? <AlertTriangle size={12} className="text-red-500" /> : <CheckCircle size={12} className="text-emerald-500" />}
            Résultat d'exécution
          </div>
          {error ? (
            <pre className="text-xs font-mono text-red-400 whitespace-pre-wrap">{error}</pre>
          ) : (
            <pre className="text-xs font-mono text-emerald-400 whitespace-pre-wrap">{output}</pre>
          )}
        </div>
      )}
    </div>
  );
}
