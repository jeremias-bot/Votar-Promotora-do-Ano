
export interface Nominee {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface SurveyData {
  nomineeId: string;
  professionalism: number;
  dedication: number;
  performance: number;
  impact: number;
  comments: string;
  voterName?: string;
}

export enum SurveyStep {
  WELCOME = 'WELCOME',
  SELECT_NOMINEE = 'SELECT_NOMINEE',
  EVALUATE = 'EVALUATE',
  COMMENTS = 'COMMENTS',
  REVIEW = 'REVIEW',
  SUCCESS = 'SUCCESS'
}
