import React from "react";
import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  total: number;
  current: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ total, current }) => {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border p-4 z-50 safe-area-bottom">
      <div className="max-w-md mx-auto flex items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between text-xs mb-1 font-mono uppercase tracking-wider text-muted-foreground">
            <span>Checklist Progress</span>
            <span className="text-primary font-bold">{percentage}%</span>
          </div>
          <Progress value={percentage} className="h-2" />
        </div>
        <div className="text-right">
          <span className="text-2xl font-display font-bold italic text-foreground">{current}</span>
          <span className="text-muted-foreground">/{total}</span>
        </div>
      </div>
    </div>
  );
};
