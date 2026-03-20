import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ThoughtInput } from "./components/ThoughtInput";
import { InsightDisplay } from "./components/InsightDisplay";
import { evolveThought } from "./services/gemini";
import { InsightResponse, ThoughtHistory } from "./types";
import { Brain, History, X, Trash2, Sparkles } from "lucide-react";

export default function App() {
  const [insight, setInsight] = useState<InsightResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<ThoughtHistory[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem("aletheia_history");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem("aletheia_history", JSON.stringify(history));
  }, [history]);

  const handleEvolve = async (thought: string) => {
    setIsLoading(true);
    setError(null);
    setInsight(null);

    try {
      // Get context from last 3 thoughts
      const context = history
        .slice(0, 3)
        .map((h) => `Thought: ${h.input}\nInsight: ${h.insight.core_understanding.definition}`)
        .join("\n\n");

      const result = await evolveThought(thought, context);
      setInsight(result);

      const newHistoryItem: ThoughtHistory = {
        id: crypto.randomUUID(),
        input: thought,
        insight: result,
        timestamp: Date.now(),
      };

      setHistory((prev) => [newHistoryItem, ...prev]);
    } catch (err) {
      console.error(err);
      setError("The research engine encountered a structural error. Please refine your input.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    if (confirm("Clear research history?")) {
      setHistory([]);
      localStorage.removeItem("aletheia_history");
    }
  };

  return (
    <div className="min-h-screen relative bg-[var(--color-bg)]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-8 py-4 flex justify-between items-center bg-[var(--color-bg)]/90 backdrop-blur-xl border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[var(--color-accent)] rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Brain size={18} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xs font-black uppercase tracking-[0.3em] text-[var(--color-text-primary)]">Aletheia</h1>
            <span className="text-[8px] text-[var(--color-text-secondary)] uppercase tracking-[0.1em] font-mono">Research Intelligence v2.0</span>
          </div>
        </div>

        <button
          onClick={() => setIsHistoryOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent)]/50 transition-all text-[10px] uppercase tracking-widest font-bold rounded-lg"
        >
          <History size={14} />
          <span>Archive</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="pt-28 pb-20 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {!insight && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 py-10"
            >
              <h2 className="text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)] leading-tight tracking-tight">
                Synthesize your <br />
                <span className="text-[var(--color-accent)]">Hypothesis.</span>
              </h2>
              <p className="text-[var(--color-text-secondary)] max-w-lg leading-relaxed text-sm">
                Aletheia deconstructs raw premises into grounded, evidence-based research. 
                Enter a research vector to begin synthesis.
              </p>
            </motion.div>
          )}

          <div className={insight || isLoading ? "sticky top-20 z-40 bg-[var(--color-bg)]/90 backdrop-blur-xl py-6 border-b border-[var(--color-border)]" : ""}>
            <ThoughtInput onEvolve={handleEvolve} isLoading={isLoading} />
          </div>

          {error && (
            <div className="p-4 dashboard-card border-red-500/30 text-red-400 text-center text-[10px] font-mono uppercase tracking-widest">
              [SYSTEM_ERROR]: {error}
            </div>
          )}

          <InsightDisplay insight={insight} isLoading={isLoading} />
        </div>
      </main>

      {/* History Sidebar */}
      <AnimatePresence>
        {isHistoryOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "circOut" }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[var(--color-surface)] border-l border-[var(--color-border)] z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-[var(--color-border)] flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <History size={16} className="text-[var(--color-accent)]" />
                  <h2 className="label-caps">Research Archive</h2>
                </div>
                <button 
                  onClick={() => setIsHistoryOpen(false)}
                  className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-[var(--color-text-secondary)]/20 gap-4">
                    <Sparkles size={32} strokeWidth={1} />
                    <p className="text-[10px] uppercase tracking-widest font-bold">Archive Empty</p>
                  </div>
                ) : (
                  history.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => {
                        setInsight(item.insight);
                        setIsHistoryOpen(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="group cursor-pointer space-y-2 p-4 dashboard-card hover:bg-[var(--color-accent)]/5 border-transparent hover:border-[var(--color-accent)]/30"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[8px] text-[var(--color-text-secondary)] font-mono">
                          {new Date(item.timestamp).toISOString().split('T')[0]}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--color-text-primary)]/90 line-clamp-2 font-medium">
                        {item.input}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {history.length > 0 && (
                <div className="p-6 border-t border-[var(--color-border)]">
                  <button
                    onClick={clearHistory}
                    className="w-full py-3 flex items-center justify-center gap-2 text-[10px] text-red-400/60 hover:text-red-400 transition-colors uppercase tracking-[0.2em] font-bold border border-red-400/10 rounded-lg"
                  >
                    <Trash2 size={12} />
                    Purge Archive
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 pointer-events-none flex justify-between items-center border-t border-[var(--color-border)]/30 bg-[var(--color-bg)]/80 backdrop-blur-md">
        <div className="text-[8px] text-[var(--color-text-secondary)]/30 uppercase tracking-[0.3em] font-mono">
          Status: Operational
        </div>
        <div className="text-[8px] text-[var(--color-text-secondary)]/30 uppercase tracking-[0.3em] font-mono">
          Aletheia Intelligence Engine
        </div>
      </footer>
    </div>
  );
}
