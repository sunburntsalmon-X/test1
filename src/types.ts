export type CaseStatus = '登记分案' | 'AI访谈' | '调解实施' | '调解终结' | '已完成';
export type RiskLevel = '高' | '中' | '低';

export interface Case {
  id: string;
  title: string;
  parties: string;
  type: string;
  status: CaseStatus;
  date: string;
  riskLevel: RiskLevel;
  summary: string;
  facts?: string[];
  legalBasis?: string[];
  interviewStep?: 'outline' | 'simulating' | 'completed';
  sessions?: { date: string; content: string }[];
}

export type ViewState = 'dashboard' | 'case_detail' | 'live_assistant';
