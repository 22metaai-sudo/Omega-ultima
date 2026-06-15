import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, ShieldAlert } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('OMEGA SYSTEM CRITICAL ERROR:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6 font-mono">
          <div className="max-w-2xl w-full bg-red-950/20 border-2 border-red-500/50 rounded-[2.5rem] p-12 backdrop-blur-3xl relative overflow-hidden shadow-[0_0_100px_rgba(239,68,68,0.2)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.1)_0%,transparent_70%)]"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-8 border border-red-500/30 animate-pulse">
                <ShieldAlert className="text-red-500" size={48} />
              </div>
              
              <h1 className="text-3xl font-black text-white uppercase tracking-[0.3em] mb-4">
                Système OMEGA Compromis
              </h1>
              
              <div className="bg-black/60 border border-red-500/20 rounded-2xl p-6 mb-8 w-full text-left">
                <div className="text-[10px] text-red-500 uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                  <AlertTriangle size={12} /> Rapport d'Erreur Critique
                </div>
                <div className="text-xs text-red-200/70 break-all font-mono leading-relaxed">
                  {this.state.error?.message || 'Erreur d\'Axiome Inconnue'}
                </div>
              </div>

              <p className="text-sm text-white/40 uppercase tracking-widest mb-10 max-w-md">
                Une instabilité dans le flux de réalité a provoqué un effondrement du noyau. Tentative de récupération recommandée.
              </p>

              <button 
                onClick={this.handleReset}
                className="group relative px-10 py-4 bg-red-500 text-white font-black uppercase tracking-[0.2em] rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(239,68,68,0.4)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative flex items-center gap-3">
                  <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                  Réinitialiser le Noyau
                </span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
