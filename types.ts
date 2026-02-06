
export enum VoiceName {
  Kore = 'Kore',
  Puck = 'Puck',
  Charon = 'Charon',
  Fenrir = 'Fenrir',
  Zephyr = 'Zephyr',
  Aoide = 'Aoide',
  Leda = 'Leda'
}

export type TabType = 'create' | 'video' | 'lab' | 'pricing' | 'billing' | 'store' | 'admin' | 'help';

export type PlanType = 'None' | 'Free' | 'Starter' | 'Pro' | 'Plus' | 'Business' | 'Enterprise' | 'Ultra';

export interface VoiceOption {
  id: VoiceName;
  name: string;
  description: string;
  gender: 'Male' | 'Female' | 'Neutral';
  style: string;
  isFree: boolean;
  languages: string[];
  sampleText: string;
}

export interface Plan {
  id: PlanType;
  name: string;
  price: number | string;
  features: string[];
  cta: string;
  popular?: boolean;
  coinsGranted: number; // Coins given when plan is activated
}

export interface CoinBundle {
  id: string;
  name: string;
  coins: number;
  price: number;
  popular?: boolean;
}
