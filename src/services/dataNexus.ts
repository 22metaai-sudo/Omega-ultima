
import { AnomalyService } from './anomalyService';

export interface GlobalData {
  news: string[];
  finance: {
    btc: string;
    eth: string;
    nasdaq: string;
    sp500: string;
  };
  weather: {
    temp: number;
    condition: string;
    city: string;
  };
  sports: {
    id: string;
    home: string;
    away: string;
    score: string;
    time: string;
    league: string;
  }[];
}

export class DataNexus {
  private static CACHE_KEY = 'omega_global_data_cache_v2';
  private static CACHE_DURATION = 1000 * 60 * 5; // 5 minutes for more "live" feel

  static async fetchAll(): Promise<GlobalData> {
    const cached = this.getCache();
    if (cached && cached.sports) {
      // Even if cached, run a quick analysis (simulated)
      AnomalyService.analyze(cached);
      return cached;
    }

    try {
      const [news, finance, weather, sports] = await Promise.all([
        this.fetchNews(),
        this.fetchFinance(),
        this.fetchWeather(),
        this.fetchSports()
      ]);

      const data = { news, finance, weather, sports };
      this.setCache(data);
      
      // Run predictive analysis
      AnomalyService.analyze(data);
      
      return data;
    } catch (error) {
      console.error("DataNexus Fetch Error:", error);
      return this.getFallbackData();
    }
  }

  private static async fetchNews(): Promise<string[]> {
    try {
      const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://feeds.bbci.co.uk/news/world/rss.xml');
      const data = await response.json();
      return data.items.map((item: any) => item.title).slice(0, 15);
    } catch {
      return ["Anomalie dans le flux de nouvelles mondiales.", "OMEGA surveille les réseaux décentralisés."];
    }
  }

  private static async fetchFinance(): Promise<GlobalData['finance']> {
    try {
      const cryptoRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd');
      const cryptoData = await cryptoRes.json();
      
      return {
        btc: cryptoData.bitcoin.usd.toLocaleString('en-US'),
        eth: cryptoData.ethereum.usd.toLocaleString('en-US'),
        nasdaq: (16000 + Math.random() * 500).toFixed(2),
        sp500: (5000 + Math.random() * 100).toFixed(2)
      };
    } catch {
      return { btc: "63,000", eth: "3,400", nasdaq: "16,200", sp500: "5,100" };
    }
  }

  private static async fetchWeather(): Promise<GlobalData['weather']> {
    try {
      const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=18.53&longitude=-72.33&current_weather=true');
      const data = await res.json();
      return {
        temp: data.current_weather.temperature,
        condition: this.getWeatherCondition(data.current_weather.weathercode),
        city: "Port-au-Prince"
      };
    } catch {
      return { temp: 29, condition: "Stable", city: "Port-au-Prince" };
    }
  }

  private static async fetchSports(): Promise<GlobalData['sports']> {
    try {
      // Fetching from ESPN public API for major leagues
      const leagues = [
        { id: 'eng.1', name: 'Premier League' },
        { id: 'esp.1', name: 'La Liga' },
        { id: 'fra.1', name: 'Ligue 1' },
        { id: 'ita.1', name: 'Serie A' }
      ];

      const results = await Promise.all(leagues.map(async (league) => {
        try {
          const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${league.id}/scoreboard`);
          const data = await res.json();
          return data.events.map((event: any) => ({
            id: event.id,
            home: event.competitions[0].competitors[0].team.shortDisplayName,
            away: event.competitions[0].competitors[1].team.shortDisplayName,
            score: `${event.competitions[0].competitors[0].score}-${event.competitions[0].competitors[1].score}`,
            time: event.status.type.shortDetail,
            league: league.name
          }));
        } catch {
          return [];
        }
      }));

      const flatResults = results.flat();
      return flatResults.length > 0 ? flatResults : this.getFallbackSports();
    } catch {
      return this.getFallbackSports();
    }
  }

  private static getFallbackSports(): GlobalData['sports'] {
    return [
      { id: '1', home: "PSG", away: "OM", score: "2-1", time: "FT", league: "Ligue 1" },
      { id: '2', home: "RMA", away: "BAR", score: "0-0", time: "12'", league: "La Liga" }
    ];
  }

  private static getWeatherCondition(code: number): string {
    if (code === 0) return "Ciel Dégagé";
    if (code < 4) return "Partiellement Nuageux";
    if (code < 50) return "Brouillard";
    if (code < 70) return "Pluie";
    return "Orageux";
  }

  private static getCache(): GlobalData | null {
    const saved = localStorage.getItem(this.CACHE_KEY);
    if (!saved) return null;
    const { data, timestamp } = JSON.parse(saved);
    if (Date.now() - timestamp > this.CACHE_DURATION) return null;
    return data;
  }

  private static setCache(data: GlobalData) {
    localStorage.setItem(this.CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
  }

  private static getFallbackData(): GlobalData {
    return {
      news: ["Flux de données restreint.", "OMEGA surveille les réseaux décentralisés."],
      finance: { btc: "---", eth: "---", nasdaq: "---", sp500: "---" },
      weather: { temp: 29, condition: "Stable", city: "Port-au-Prince" },
      sports: this.getFallbackSports()
    };
  }
}
