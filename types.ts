
export interface TacticalAction {
  task: string;
  deliverable: string;
  responsible: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface Phase {
  title: string;
  timeline: string;
  description: string;
  actions: TacticalAction[];
}

export interface StrategicPlan {
  milestone: string;
  phases: Phase[];
  resources: {
    budget: string;
    humanTalent: string[];
    tools: string[];
  };
  bottlenecks: string[];
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}
