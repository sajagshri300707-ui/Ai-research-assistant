import { motion, AnimatePresence } from "motion/react";
import { InsightResponse } from "../types";
import { InsightCard } from "./InsightCard";
import { 
  Target, 
  Zap, 
  EyeOff, 
  ArrowRightCircle, 
  Swords, 
  PlayCircle, 
  Link2,
  Sparkles
} from "lucide-react";

interface InsightDisplayProps {
  insight: InsightResponse | null;
  isLoading: boolean;
}

export function InsightDisplay({ insight, isLoading }: InsightDisplayProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-8">
        <div className="w-12 h-12 border-2 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin" />
        
        <div className="flex flex-col items-center gap-2">
          <h2 className="label-caps">Synthesizing Research...</h2>
          <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] animate-pulse">
            Executing deep evaluation across all vectors
          </p>
        </div>
      </div>
    );
  }

  if (!insight) return null;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* 🧩 Core Understanding */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 border-l-2 border-[var(--color-accent)] pl-6 mb-2">
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <Target size={14} />
            <span className="label-caps">🧩 Core Understanding</span>
          </div>
        </div>
        <InsightCard title="Definition" delay={0.1}>
          {insight.core_understanding.definition}
        </InsightCard>
        <InsightCard title="Context" delay={0.2}>
          {insight.core_understanding.context}
        </InsightCard>
        <InsightCard title="Scope" delay={0.3}>
          {insight.core_understanding.scope}
        </InsightCard>
      </div>

      {/* ⚙️ Deep Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 border-l-2 border-[var(--color-accent)] pl-6 mb-2">
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <Zap size={14} />
            <span className="label-caps">⚙️ Deep Explanation</span>
          </div>
        </div>
        <InsightCard title="Mechanism" delay={0.4}>
          {insight.deep_explanation.mechanism}
        </InsightCard>
        <InsightCard title="Key Drivers" delay={0.5}>
          {insight.deep_explanation.key_drivers}
        </InsightCard>
        <InsightCard title="Underlying Assumptions" delay={0.6}>
          {insight.deep_explanation.underlying_assumptions}
        </InsightCard>
      </div>

      {/* 📊 Evidence Layer */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-4 border-l-2 border-[var(--color-accent)] pl-6 mb-2">
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <Link2 size={14} />
            <span className="label-caps">📊 Evidence Layer</span>
          </div>
        </div>
        <InsightCard title="Data Points" delay={0.7}>
          <ul className="list-disc list-inside space-y-1 text-sm">
            {insight.evidence_layer.data_points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </InsightCard>
        <InsightCard title="Research Studies" delay={0.8}>
          <ul className="list-disc list-inside space-y-1 text-sm">
            {insight.evidence_layer.research_studies.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </InsightCard>
        <InsightCard title="Industry Signals" delay={0.9}>
          <ul className="list-disc list-inside space-y-1 text-sm">
            {insight.evidence_layer.industry_signals.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </InsightCard>
        <InsightCard title="Case Studies" delay={1.0}>
          <ul className="list-disc list-inside space-y-1 text-sm">
            {insight.evidence_layer.case_studies.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </InsightCard>
      </div>

      {/* 📉 Impact Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 border-l-2 border-[var(--color-accent)] pl-6 mb-2">
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <ArrowRightCircle size={14} />
            <span className="label-caps">📉 Impact Analysis</span>
          </div>
        </div>
        <InsightCard title="Immediate Effects" delay={1.1}>
          {insight.impact_analysis.immediate_effects}
        </InsightCard>
        <InsightCard title="Long-term Effects" delay={1.2}>
          {insight.impact_analysis.long_term_effects}
        </InsightCard>
        <InsightCard title="Affected Groups" delay={1.3}>
          {insight.impact_analysis.affected_groups}
        </InsightCard>
      </div>

      {/* 🔄 System-Level Thinking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 border-l-2 border-[var(--color-accent)] pl-6 mb-2">
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <Swords size={14} />
            <span className="label-caps">🔄 System-Level Thinking</span>
          </div>
        </div>
        <InsightCard title="Structural Changes" delay={1.4}>
          {insight.system_thinking.structural_changes}
        </InsightCard>
        <InsightCard title="Second-order Effects" delay={1.5}>
          {insight.system_thinking.second_order_effects}
        </InsightCard>
        <InsightCard title="Risks & Limitations" className="border-red-500/20 bg-red-500/5" delay={1.6}>
          {insight.system_thinking.risks_limitations}
        </InsightCard>
      </div>

      {/* 🚀 Opportunity & Strategy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 border-l-2 border-[var(--color-accent)] pl-6 mb-2">
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <PlayCircle size={14} />
            <span className="label-caps">🚀 Opportunity & Strategy</span>
          </div>
        </div>
        <InsightCard title="Opportunities" className="border-emerald-500/20 bg-emerald-500/5" delay={1.7}>
          {insight.opportunity_strategy.opportunities}
        </InsightCard>
        <InsightCard title="Skills Required" delay={1.8}>
          {insight.opportunity_strategy.skills_required}
        </InsightCard>
        <InsightCard title="Actionable Strategy" className="border-emerald-500/20 bg-emerald-500/5" delay={1.9}>
          {insight.opportunity_strategy.actionable_strategy}
        </InsightCard>
      </div>

      {/* 🧠 Critical Thinking and sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2 border-l-2 border-[var(--color-accent)] pl-6 mb-2">
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <Sparkles size={14} />
            <span className="label-caps">🧠 Critical Thinking and sources</span>
          </div>
        </div>
        <InsightCard title="Counterarguments" className="border-orange-500/20 bg-orange-500/5" delay={2.0}>
          {insight.critical_thinking.counterarguments}
        </InsightCard>
        
        {/* Sources */}
        {insight.sources && insight.sources.length > 0 && (
          <div className="dashboard-card p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-2">
              <Link2 size={14} className="text-[var(--color-accent)]" />
              <h3 className="label-caps">Research Sources</h3>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {insight.sources.map((source, i) => (
                source.web && (
                  <a 
                    key={i}
                    href={source.web.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2 hover:bg-[var(--color-accent)]/5 rounded transition-colors group"
                  >
                    <div className="flex flex-col gap-0.5">
                      <p className="text-[10px] font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">{source.web.title}</p>
                      <p className="text-[8px] text-[var(--color-text-secondary)] truncate max-w-[200px]">{source.web.uri}</p>
                    </div>
                    <span className="text-[8px] font-mono text-[var(--color-accent)] opacity-40">[{i + 1}]</span>
                  </a>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
