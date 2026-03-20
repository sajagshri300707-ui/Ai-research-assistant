import { motion } from "motion/react";
import { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InsightCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function InsightCard({ title, icon, children, className, delay = 0 }: InsightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={cn("dashboard-card p-5 flex flex-col gap-3", className)}
    >
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-2">
        {icon && <div className="text-[var(--color-accent)]">{icon}</div>}
        <h3 className="label-caps">
          {title}
        </h3>
      </div>
      <div className="text-[var(--color-text-primary)] leading-relaxed font-sans text-sm md:text-base">
        {children}
      </div>
    </motion.div>
  );
}
