export type ViewTab = 
  | 'home'
  | 'services'
  | 'ai-therapist'
  | 'assessment'
  | 'chat'
  | 'routine'
  | 'dashboard'
  | 'plans'
  | 'admin'
  | 'about'
  | 'calm-tools'
  | 'soundscapes'
  | 'mood'
  | 'journal'
  | 'challenges';

export type TabType = ViewTab;

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  primaryFocus?: string;
  authProvider?: string;
  plan: 'free' | 'pro_1_month' | 'pro_3_months_offer';
  planStatus: 'free' | 'active' | 'none';
  isAdmin?: boolean;
  subscription?: {
    plan: string;
    status: string;
    expiresAt?: string;
  };
}

export interface Affirmation {
  theme: string;
  quote: string;
  author: string;
}

export interface AssessmentResult {
  problemTitle: string;
  problemSummary: string;
  urgencyLevel: 'standard' | 'moderate' | 'high' | 'urgent';
  keyMechanisms: string[];
}

export interface MoodEntry {
  id: string;
  timestamp: string;
  rating: number;
  moodLabel: 'Joyful' | 'Calm' | 'Content' | 'Neutral' | 'Anxious' | 'Overwhelmed' | 'Sad' | 'Tired';
  energy: number;
  tags: string[];
  note?: string;
}

export interface JournalEntry {
  id: string;
  timestamp: string;
  type: 'gratitude' | 'reflection';
  title?: string;
  content: string;
  gratitudes?: string[];
  moodTag?: string;
}

export interface Challenge {
  id: string;
  category: 'breathing' | 'mindfulness' | 'gratitude' | 'self-care' | 'movement';
  title: string;
  description: string;
  durationMinutes: number;
  completed: boolean;
  completedAt?: string;
}
