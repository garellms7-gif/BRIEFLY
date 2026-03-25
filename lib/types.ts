export interface ActionItem {
  task: string;
  owner: string | null;
  deadline: string | null;
}

export interface MeetingResult {
  summary: string;
  decisions: string[];
  actionItems: ActionItem[];
  followUpQuestions: string[];
  healthScore: number;
  healthSummary: string;
}
