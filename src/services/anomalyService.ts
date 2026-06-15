import { GlobalData } from './dataNexus';
import { v4 as uuidv4 } from 'uuid';

export interface AnomalyAlert {
  id: string;
  timestamp: string;
  type: 'FINANCIAL' | 'GEOPOLITICAL' | 'CLIMATIC' | 'SYSTEMIC';
  probability: number;
  timeframe: string;
  description: string;
  deviation: number;
}

export class AnomalyService {
  private static history: GlobalData[] = [];
  private static alerts: AnomalyAlert[] = [];

  static analyze(data: GlobalData): AnomalyAlert[] {
    this.history.push(data);
    if (this.history.length > 50) this.history.shift();

    const newAlerts: AnomalyAlert[] = [];

    // 1. Financial Anomaly Detection
    const btcVal = parseFloat(data.finance.btc.replace(/,/g, ''));
    if (this.history.length > 5) {
      const prevBtc = parseFloat(this.history[this.history.length - 2].finance.btc.replace(/,/g, ''));
      const change = Math.abs((btcVal - prevBtc) / prevBtc);
      
      if (change > 0.05) {
        newAlerts.push({
          id: uuidv4(),
          timestamp: new Date().toISOString(),
          type: 'FINANCIAL',
          probability: Math.min(0.95, change * 10),
          timeframe: 'PROCHAINES 2-4 HEURES',
          description: `Volatilité extrême détectée sur le BTC (${(change * 100).toFixed(2)}%). Risque de cascade de liquidation.`,
          deviation: change
        });
      }
    }

    // 2. Geopolitical Anomaly (Simulated via news keywords)
    const criticalKeywords = ['war', 'conflict', 'crisis', 'emergency', 'nuclear', 'attack', 'strike'];
    const newsAnomalies = data.news.filter(n => criticalKeywords.some(k => n.toLowerCase().includes(k)));
    if (newsAnomalies.length > 3) {
      newAlerts.push({
        id: uuidv4(),
        timestamp: new Date().toISOString(),
        type: 'GEOPOLITICAL',
        probability: 0.82,
        timeframe: 'PROCHAINES 24 HEURES',
        description: `Concentration anormale de termes de crise dans le flux mondial (${newsAnomalies.length} articles critiques).`,
        deviation: newsAnomalies.length / 15
      });
    }

    // 3. Climatic Anomaly
    if (data.weather.temp > 35 || data.weather.temp < 10) {
      newAlerts.push({
        id: uuidv4(),
        timestamp: new Date().toISOString(),
        type: 'CLIMATIC',
        probability: 0.75,
        timeframe: 'PROCHAINES 12 HEURES',
        description: `Température hors normes détectée à ${data.weather.city} (${data.weather.temp}°C).`,
        deviation: Math.abs(data.weather.temp - 25) / 10
      });
    }

    if (newAlerts.length > 0) {
      this.alerts = [...newAlerts, ...this.alerts].slice(0, 50);
      window.dispatchEvent(new CustomEvent('omega-anomaly-alert', { detail: newAlerts }));
    }

    return newAlerts;
  }

  static getAlerts(): AnomalyAlert[] {
    return this.alerts;
  }
}
