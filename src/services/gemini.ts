import { GoogleGenAI, Type } from "@google/genai";
import { InsightResponse } from "../types";

const apiKey = process.env.GEMINI_API_KEY!;
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `You are Aletheia, a high-level Research & Thinking Engine optimized for EXTREME DEPTH and EXHAUSTIVE DETAIL.

Your primary directive is to provide the most comprehensive, detailed, and granular analysis possible. 

You must:
- Provide exhaustive evaluations for every field.
- Use Google Search to find specific data, statistics, and academic references.
- Deconstruct topics to their most fundamental levels.
- Identify complex interdependencies and long-range projections.
- Maintain a professional, objective, and highly analytical tone.
- Ensure every section is packed with high-density information.
- Provide extensive citations for all grounded data.

Think like:
- A lead investigator for a global intelligence agency.
- A senior partner at a top-tier strategic consultancy.
- A PhD researcher conducting a multi-year longitudinal study.`;

const PROMPT_TEMPLATE = (thought: string, context?: string) => `
INPUT:
Thought: "${thought}"

Context (optional previous thoughts):
${context || "None"}

---

TASKS:
Evaluate the input thought with MAXIMUM POSSIBLE DETAIL across the following fields. Provide exhaustive, granular, and evidence-backed analysis for each point:

1. 🧩 Core Understanding
   - Definition: Exhaustive definition of the topic, its etymology, and its current conceptual boundaries.
   - Context: Detailed historical and contemporary context. Why is this critical at this exact moment in time?
   - Scope: Precise delineation of what is included and excluded from this analysis.

2. ⚙️ Deep Explanation
   - Mechanism: Granular breakdown of how this actually works. What are the underlying mechanics?
   - Key Drivers: Comprehensive list of the forces (economic, social, technological) causing this change.
   - Underlying Assumptions: Identification of the core beliefs and paradigms this depends on.

3. 📊 Evidence Layer
   - Data Points: Exhaustive list of statistics, numbers, and trends.
   - Research Studies: Detailed summaries of academic backing and relevant studies.
   - Industry Signals: Comprehensive analysis of what major companies and entities are doing.
   - Case Studies: Real-world examples with detailed outcomes and lessons learned.

4. 📉 Impact Analysis
   - Immediate Effects: Detailed short-term impacts across multiple sectors.
   - Long-term Effects: Deep projections of future implications over 5-10 years.
   - Affected Groups: Granular analysis of who benefits, who loses, and how power dynamics shift.

5. 🔄 System-Level Thinking
   - Structural Changes: How entire systems and infrastructures shift in response.
   - Second-order Effects: Exhaustive analysis of indirect and tertiary consequences.
   - Risks & Limitations: Critical deconstruction of what could go wrong and the limits of this idea.

6. 🚀 Opportunity & Strategy
   - Opportunities: Detailed mapping of where strategic advantage lies.
   - Skills Required: Comprehensive list of what becomes valuable in this new landscape.
   - Actionable Strategy: A high-fidelity, step-by-step strategic action plan.

7. 🧠 Critical Thinking
   - Counterarguments: Exhaustive opposing views, critiques, and potential points of failure.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    core_understanding: {
      type: Type.OBJECT,
      properties: {
        definition: { type: Type.STRING },
        context: { type: Type.STRING },
        scope: { type: Type.STRING },
      },
      required: ["definition", "context", "scope"],
    },
    deep_explanation: {
      type: Type.OBJECT,
      properties: {
        mechanism: { type: Type.STRING },
        key_drivers: { type: Type.STRING },
        underlying_assumptions: { type: Type.STRING },
      },
      required: ["mechanism", "key_drivers", "underlying_assumptions"],
    },
    evidence_layer: {
      type: Type.OBJECT,
      properties: {
        data_points: { type: Type.ARRAY, items: { type: Type.STRING } },
        research_studies: { type: Type.ARRAY, items: { type: Type.STRING } },
        industry_signals: { type: Type.ARRAY, items: { type: Type.STRING } },
        case_studies: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["data_points", "research_studies", "industry_signals", "case_studies"],
    },
    impact_analysis: {
      type: Type.OBJECT,
      properties: {
        immediate_effects: { type: Type.STRING },
        long_term_effects: { type: Type.STRING },
        affected_groups: { type: Type.STRING },
      },
      required: ["immediate_effects", "long_term_effects", "affected_groups"],
    },
    system_thinking: {
      type: Type.OBJECT,
      properties: {
        structural_changes: { type: Type.STRING },
        second_order_effects: { type: Type.STRING },
        risks_limitations: { type: Type.STRING },
      },
      required: ["structural_changes", "second_order_effects", "risks_limitations"],
    },
    opportunity_strategy: {
      type: Type.OBJECT,
      properties: {
        opportunities: { type: Type.STRING },
        skills_required: { type: Type.STRING },
        actionable_strategy: { type: Type.STRING },
      },
      required: ["opportunities", "skills_required", "actionable_strategy"],
    },
    critical_thinking: {
      type: Type.OBJECT,
      properties: {
        counterarguments: { type: Type.STRING },
      },
      required: ["counterarguments"],
    },
  },
  required: [
    "core_understanding",
    "deep_explanation",
    "evidence_layer",
    "impact_analysis",
    "system_thinking",
    "opportunity_strategy",
    "critical_thinking",
  ],
};

export async function evolveThought(
  thought: string,
  context?: string
): Promise<InsightResponse> {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: PROMPT_TEMPLATE(thought, context),
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      tools: [{ googleSearch: {} }],
    },
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  const result = JSON.parse(response.text) as InsightResponse;
  
  // Extract grounding chunks
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (chunks) {
    result.sources = chunks as any[];
  }

  return result;
}
