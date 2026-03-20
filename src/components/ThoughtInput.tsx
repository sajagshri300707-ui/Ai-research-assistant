import { motion } from "motion/react";
import { useState, useRef, useEffect, FormEvent } from "react";
import { Send, Sparkles, Loader2 } from "lucide-react";

interface ThoughtInputProps {
  onEvolve: (thought: string) => void;
  isLoading: boolean;
}

export function ThoughtInput({ onEvolve, isLoading }: ThoughtInputProps) {
  const [thought, setThought] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (thought.trim() && !isLoading) {
      onEvolve(thought.trim());
      setThought("");
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [thought]);

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="dashboard-card p-6 w-full max-w-3xl mx-auto relative overflow-hidden group"
    >
      <div className="flex items-center justify-between mb-4 border-b border-[var(--color-border)] pb-2">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-[var(--color-accent)]" />
          <span className="label-caps">
            Analysis Input
          </span>
        </div>
        <div className="text-[9px] font-mono text-[var(--color-text-secondary)] uppercase">Status: {isLoading ? "Processing" : "Ready"}</div>
      </div>
      
      <div className="relative flex flex-col gap-4">
        <textarea
          ref={textareaRef}
          value={thought}
          onChange={(e) => setThought(e.target.value)}
          placeholder="Enter research hypothesis or raw data..."
          className="bg-transparent border-none outline-none text-lg font-sans text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/30 resize-none min-h-[80px] w-full caret-[var(--color-accent)]"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-[var(--color-border)]">
          <div className="text-[10px] text-[var(--color-text-secondary)] font-mono uppercase tracking-tighter">
            {thought.length > 0 ? `CHARS: ${thought.length}` : "CMD + ENTER TO EVOLVE"}
          </div>
          
          <button
            type="submit"
            disabled={!thought.trim() || isLoading}
            className="flex items-center gap-2 px-6 py-2 bg-[var(--color-accent)] text-white font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed rounded-lg"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={14} />
            ) : (
              <>
                <span>EXECUTE</span>
                <Send size={12} />
              </>
            )}
          </button>
        </div>
      </div>
    </motion.form>
  );
}
