export enum RiskLevel {
  SAFE = 'safe',
  LOW = 'low',
  HIGH = 'high'
}

export enum PersonaId {
  AURELIUS = 'aurelius',
  NIETZSCHE = 'nietzsche',
  SIDDHARTHA = 'siddhartha',
  ARISTOTLE = 'aristotle',
  UNKNOWN = 'unknown'
}

export interface Persona {
  id: PersonaId;
  name: string;
  title: string;
  school: string; // e.g., Stoicism
  description: string;
  avatarColor: string;
}

export interface AnalysisResult {
  sentiment: string;
  keywords: string[];
  recommendedPersonaId: PersonaId;
  riskLevel: RiskLevel;
  reasoning: string;
}

export interface DiaryEntry {
  id: string;
  date: string;
  content: string;
  analysis?: AnalysisResult;
  reply?: string;
  replyAuthor?: Persona;
}

export type ViewState = 'landing' | 'writing' | 'analyzing' | 'reading' | 'history';