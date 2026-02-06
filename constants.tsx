
import { VoiceName, VoiceOption, Plan, CoinBundle } from './types';

export const VOICES: VoiceOption[] = [
  { id: VoiceName.Kore, name: 'Kore', description: 'Energetic & Pro', gender: 'Female', style: 'Business', isFree: true, languages: ['English', 'Spanish', 'French'], sampleText: "Hi, I'm Kore. I bring energy and professionalism to your projects." },
  { id: VoiceName.Puck, name: 'Puck', description: 'Young & Bright', gender: 'Neutral', style: 'Creative', isFree: true, languages: ['English', 'German'], sampleText: "Hello there! I'm Puck. Let's create something bright and imaginative together." },
  { id: VoiceName.Zephyr, name: 'Zephyr', description: 'Friendly & Calm', gender: 'Female', style: 'Support', isFree: true, languages: ['English', 'Hindi', 'Arabic'], sampleText: "Greetings. I'm Zephyr. I'm here to provide a calm and friendly voice for your needs." },
  { id: VoiceName.Charon, name: 'Charon', description: 'Deep & Bold', gender: 'Male', style: 'Educational', isFree: false, languages: ['English', 'Japanese'], sampleText: "I am Charon. My voice is deep and authoritative, perfect for educational content." },
  { id: VoiceName.Fenrir, name: 'Fenrir', description: 'Mature & Sophisticated', gender: 'Male', style: 'Documentary', isFree: false, languages: ['English', 'Russian'], sampleText: "This is Fenrir. I offer a mature and sophisticated tone for documentaries and narratives." },
  { id: VoiceName.Aoide, name: 'Aoide', description: 'Melodic & Soft', gender: 'Female', style: 'Poetic', isFree: false, languages: ['English', 'Italian'], sampleText: "I am Aoide. My soft, melodic tone is ideal for poetry and gentle storytelling." },
  { id: VoiceName.Leda, name: 'Leda', description: 'Authoritative', gender: 'Female', style: 'News', isFree: false, languages: ['English', 'Chinese'], sampleText: "Reporting live, I'm Leda. Providing an authoritative voice for your news and updates." },
];

export const PLANS: Plan[] = [
  { id: 'Free', name: 'Free', price: 0, features: ['3 Voices', 'English Only', '10 Welcome Coins'], cta: 'Select Free', coinsGranted: 10 },
  { id: 'Starter', name: 'Starter', price: 9, features: ['All Voices', '10 Languages', '100 Coins Included'], cta: 'Upgrade', coinsGranted: 100 },
  { id: 'Pro', name: 'Pro', price: 29, features: ['Unlimited Voice Access', 'Commercial License', '500 Coins Included'], cta: 'Get Started', popular: true, coinsGranted: 500 },
  { id: 'Plus', name: 'Plus', price: 49, features: ['Advanced Video', 'High Priority', '1000 Coins Included'], cta: 'Go Plus', coinsGranted: 1000 },
  { id: 'Business', name: 'Business', price: 99, features: ['Team Access', 'Custom Voices', '2500 Coins Included'], cta: 'Go Business', coinsGranted: 2500 },
  { id: 'Enterprise', name: 'Enterprise', price: 'Custom', features: ['Dedicated Support', 'Whitelabel', 'Unlimited Coins'], cta: 'Contact Sales', coinsGranted: 999999 },
  { id: 'Ultra', name: 'Ultra Activation', price: 0, features: ['Admin Access', 'Unlimited Everything', 'No Limits'], cta: 'Admin Active', coinsGranted: 999999 }
];

export const COIN_BUNDLES: CoinBundle[] = [
  { id: 'small', name: 'Starter Pack', coins: 50, price: 5 },
  { id: 'medium', name: 'Power Pack', coins: 250, price: 15, popular: true },
  { id: 'large', name: 'Mega Pack', coins: 1000, price: 45 },
];

export const COST_PER_VOICE = 10;
export const COST_PER_VIDEO = 10;
export const COST_PER_LAB = 5;
