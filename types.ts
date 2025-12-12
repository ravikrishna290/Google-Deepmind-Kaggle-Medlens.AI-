
export enum AppState {
  LANDING = 'LANDING',
  SCANNING_PAGE = 'SCANNING_PAGE',
  CAMERA = 'CAMERA',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface MedicalAnalysis {
  category: 'Lab Report' | 'Prescription' | 'Radiology (X-Ray/Scan)' | 'Medication/Pill' | 'Food/Nutrition' | 'Medical Bill' | 'Fitness Chart' | 'General Medical';
  summary: string;
  confidence_score: number;
  key_findings: Array<{
    finding: string;
    is_abnormal: boolean;
    severity?: 'low' | 'medium' | 'high';
  }>;
  chart_data?: Array<{
    label: string;
    value: number;
    unit?: string;
  }>;
  simplified_explanation: string;
  medical_terms_defined: Array<{
    term: string;
    definition: string;
  }>;
  action_plan: string[];
  diet_fitness_suggestions: string[];
  warnings: string[];
  disclaimer: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export interface AnalysisError {
  message: string;
  details?: string;
}
