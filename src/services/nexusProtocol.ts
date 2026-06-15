
export enum NexusCommand {
  ANALYZE = 'ANALYZE',
  DIAGNOSTIC = 'DIAGNOSTIC',
  STRATEGY = 'STRATEGY',
  MONITOR = 'MONITOR',
  LEARN = 'LEARN',
  SYNC = 'SYNC',
  SECURITY = 'SECURITY'
}

export interface CommandResponse {
  status: 'SUCCESS' | 'FAILURE' | 'PENDING' | 'MFA_REQUIRED';
  data: any;
  timestamp: string;
  neuralLoad: number;
}

export const NEXUS_PROTOCOL = {
  [NexusCommand.ANALYZE]: {
    description: 'Perform deep data analysis on a specific target.',
    parameters: ['target', 'depth', 'mode'],
    required: ['target'],
    highImpact: false
  },
  [NexusCommand.DIAGNOSTIC]: {
    description: 'Run full system integrity check.',
    parameters: ['level'],
    required: [],
    highImpact: false
  },
  [NexusCommand.STRATEGY]: {
    description: 'Generate strategic projections based on current data.',
    parameters: ['objective', 'horizon', 'risk_profile'],
    required: ['objective'],
    highImpact: true
  },
  [NexusCommand.MONITOR]: {
    description: 'Initialize real-time monitoring of global streams.',
    parameters: ['stream_type', 'frequency'],
    required: ['stream_type'],
    highImpact: false
  },
  [NexusCommand.LEARN]: {
    description: 'Manually trigger knowledge base update from recent interactions.',
    parameters: ['source_id'],
    required: [],
    highImpact: true
  },
  [NexusCommand.SYNC]: {
    description: 'Synchronize local state with global NEXUS nodes.',
    parameters: [],
    required: [],
    highImpact: false
  },
  [NexusCommand.SECURITY]: {
    description: 'Configure security protocols and encryption levels.',
    parameters: ['level', 'encryption'],
    required: ['level'],
    highImpact: true
  }
};

export function isHighImpact(command: NexusCommand): boolean {
  return NEXUS_PROTOCOL[command]?.highImpact || false;
}

export function parseCommand(input: string): { command: NexusCommand; params: Record<string, string> } | null {
  const trimmed = input.trim();
  if (!trimmed.startsWith('/')) return null;

  const parts = trimmed.slice(1).split(' ');
  const commandName = parts[0].toUpperCase();
  
  if (!(commandName in NexusCommand)) return null;

  const command = commandName as NexusCommand;
  const params: Record<string, string> = {};

  const paramParts = parts.slice(1).join(' ').split('--').filter(p => p.trim());
  paramParts.forEach(p => {
    const [key, ...valParts] = p.trim().split('=');
    if (key && valParts.length > 0) {
      params[key.trim()] = valParts.join('=').replace(/^["']|["']$/g, '').trim();
    }
  });

  return { command, params };
}
