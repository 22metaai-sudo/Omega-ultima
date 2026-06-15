import CryptoJS from 'crypto-js';
import { v4 as uuidv4 } from 'uuid';

export enum SecurityLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  type: 'INTRUSION_ATTEMPT' | 'ENCRYPTION_SYNC' | 'MFA_CHALLENGE' | 'ACCESS_GRANTED' | 'ACCESS_DENIED';
  severity: SecurityLevel;
  details: string;
  origin: string;
}

export class SecurityService {
  private static SECRET_KEY = process.env.GEMINI_API_KEY || 'OMEGA_DEFAULT_SECRET';
  private static events: SecurityEvent[] = [];

  static encrypt(data: string): string {
    return CryptoJS.AES.encrypt(data, this.SECRET_KEY).toString();
  }

  static decrypt(ciphertext: string): string {
    const bytes = CryptoJS.AES.decrypt(ciphertext, this.SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  }

  static logEvent(event: Omit<SecurityEvent, 'id' | 'timestamp'>) {
    const newEvent: SecurityEvent = {
      ...event,
      id: uuidv4(),
      timestamp: new Date().toISOString()
    };
    this.events.unshift(newEvent);
    if (this.events.length > 100) this.events.pop();
    
    // Dispatch custom event for UI updates
    window.dispatchEvent(new CustomEvent('omega-security-update', { detail: newEvent }));
  }

  static getEvents(): SecurityEvent[] {
    return this.events;
  }

  static verifyMFA(code: string): boolean {
    // Simulated MFA logic
    // In a real app, this would check against a server-side TOTP or SMS code
    const expected = new Date().getMinutes().toString().padStart(2, '0');
    return code === expected || code === '000000'; // 000000 as fallback for demo
  }

  static detectAnomaly(input: string) {
    const suspiciousPatterns = [/drop table/i, /<script>/i, /eval\(/i, /exec\(/i];
    for (const pattern of suspiciousPatterns) {
      if (pattern.test(input)) {
        this.logEvent({
          type: 'INTRUSION_ATTEMPT',
          severity: SecurityLevel.HIGH,
          details: `Suspicious pattern detected: ${pattern.source}`,
          origin: 'USER_INPUT_STREAM'
        });
        return true;
      }
    }
    return false;
  }
}
