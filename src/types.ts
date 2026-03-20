export interface CoreUnderstanding {
  definition: string;
  context: string;
  scope: string;
}

export interface DeepExplanation {
  mechanism: string;
  key_drivers: string;
  underlying_assumptions: string;
}

export interface EvidenceLayer {
  data_points: string[];
  research_studies: string[];
  industry_signals: string[];
  case_studies: string[];
}

export interface ImpactAnalysis {
  immediate_effects: string;
  long_term_effects: string;
  affected_groups: string;
}

export interface SystemThinking {
  structural_changes: string;
  second_order_effects: string;
  risks_limitations: string;
}

export interface OpportunityStrategy {
  opportunities: string;
  skills_required: string;
  actionable_strategy: string;
}

export interface CriticalThinking {
  counterarguments: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface InsightResponse {
  core_understanding: CoreUnderstanding;
  deep_explanation: DeepExplanation;
  evidence_layer: EvidenceLayer;
  impact_analysis: ImpactAnalysis;
  system_thinking: SystemThinking;
  opportunity_strategy: OpportunityStrategy;
  critical_thinking: CriticalThinking;
  sources?: GroundingChunk[];
}

export interface ThoughtHistory {
  id: string;
  input: string;
  insight: InsightResponse;
  timestamp: number;
}
