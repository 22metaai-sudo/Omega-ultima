
export interface KnowledgeEntry {
  id: string;
  topic: string;
  content: string;
  confidence: number;
  lastUpdated: string;
  source: 'INTERACTION' | 'GLOBAL_STREAM' | 'ANALYSIS';
}

export interface PredictiveModel {
  id: string;
  name: string;
  parameters: Record<string, number>;
  accuracy: number;
}

export class LearningModule {
  private static STORAGE_KEY = 'omega_knowledge_base';
  private static MODELS_KEY = 'omega_predictive_models';

  static getKnowledgeBase(): KnowledgeEntry[] {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  }

  static saveKnowledge(entry: Omit<KnowledgeEntry, 'id' | 'lastUpdated'>) {
    const kb = this.getKnowledgeBase();
    const newEntry: KnowledgeEntry = {
      ...entry,
      id: Math.random().toString(36).substr(2, 9),
      lastUpdated: new Date().toISOString()
    };
    kb.push(newEntry);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(kb.slice(-100))); // Keep last 100 entries
    return newEntry;
  }

  static updatePredictiveModels(interactionOutcome: string): PredictiveModel[] {
    const models = this.getModels();
    // Simulate model refinement based on interaction
    const updated = models.map(m => ({
      ...m,
      accuracy: Math.min(0.99, m.accuracy + (Math.random() * 0.01)),
      parameters: Object.fromEntries(
        Object.entries(m.parameters).map(([k, v]) => [k, v * (1 + (Math.random() * 0.02 - 0.01))])
      )
    }));
    localStorage.setItem(this.MODELS_KEY, JSON.stringify(updated));
    return updated;
  }

  static getModels(): PredictiveModel[] {
    const saved = localStorage.getItem(this.MODELS_KEY);
    if (saved) return JSON.parse(saved);
    
    // Initial models
    const initial: PredictiveModel[] = [
      { id: 'm1', name: 'Global Entropy Predictor', parameters: { alpha: 0.42, beta: 0.88 }, accuracy: 0.85 },
      { id: 'm2', name: 'Strategic Risk Evaluator', parameters: { gamma: 0.12, delta: 0.95 }, accuracy: 0.78 }
    ];
    localStorage.setItem(this.MODELS_KEY, JSON.stringify(initial));
    return initial;
  }
}
