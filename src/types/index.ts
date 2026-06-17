export type ModelFamily = 'Claude' | 'ChatGPT' | 'Gemini';
export type ModelVariant = 'Opus' | 'Sonnet' | 'GPT-4o' | 'GPT-3.5' | 'Advanced' | 'Flash';
export type TechStack = 'Legacy C++ / C#' | 'Python / Data Science' | 'Frontend React / UI' | 'API Integrations / Go';

export interface ModelStats {
  family: ModelFamily;
  variant: ModelVariant;
  tokenCostPerTick: number; // Cost in capital per tick
  speed: number;            // LOC per tick max throughput
  quality: number;          // Base pass rate (0.0 to 1.0)
  specialty: TechStack;
}

export const MODELS: Record<ModelVariant, ModelStats> = {
  'Opus': { family: 'Claude', variant: 'Opus', tokenCostPerTick: 10, speed: 2, quality: 0.95, specialty: 'Python / Data Science' },
  'Sonnet': { family: 'Claude', variant: 'Sonnet', tokenCostPerTick: 4, speed: 8, quality: 0.85, specialty: 'Frontend React / UI' },
  'GPT-4o': { family: 'ChatGPT', variant: 'GPT-4o', tokenCostPerTick: 12, speed: 4, quality: 0.95, specialty: 'Legacy C++ / C#' },
  'GPT-3.5': { family: 'ChatGPT', variant: 'GPT-3.5', tokenCostPerTick: 1, speed: 15, quality: 0.70, specialty: 'Legacy C++ / C#' }, 
  'Advanced': { family: 'Gemini', variant: 'Advanced', tokenCostPerTick: 7, speed: 6, quality: 0.90, specialty: 'API Integrations / Go' },
  'Flash': { family: 'Gemini', variant: 'Flash', tokenCostPerTick: 1, speed: 20, quality: 0.80, specialty: 'Frontend React / UI' }
};

export interface AgentNodeData extends Record<string, unknown> {
  variant: ModelVariant;
  status: 'idle' | 'generating' | 'lagging';
  currentThroughput: number; // LOC/sec effectively processed
  lagAccumulated: number; // For rendering warnings
}

export interface Ticket {
  id: string;
  title: string;
  targetLOC: number;
  techStack: TechStack;
  reward: number; // Capital rewarded on completion
}

export interface Upgrades {
  vectorDB: boolean;       // 6-hour shift instead of 5
  rubberDuck: boolean;     // +15% pass rate for cheap models
  cloudflareVIP: boolean;  // prevents lag cascade
  promptIntern: boolean;   // -10% token cost for heavy models
  espressoMachine: boolean;// +20% generation speed
}
