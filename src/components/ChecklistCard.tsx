import React from "react";
import type { ChecklistItem } from "@/data";
import { CheckCircle2, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { motion } from "framer-motion";

import timingImg from "@/assets/timing.jpg";
import swingImg from "@/assets/swing.jpg";

const imageMap: Record<string, string> = {
  timing: timingImg,
  swing: swingImg,
};

interface ChecklistCardProps {
  item: ChecklistItem;
  isChecked: boolean;
  onToggle: (id: string) => void;
}

export const ChecklistCard: React.FC<ChecklistCardProps> = ({ item, isChecked, onToggle }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  // Sync open state with checked state initially or when checked changes?
  // User logic: checking it doesn't necessarily mean we close it, but maybe we want to keep manual control.
  // The original code had `open={isOpen || isChecked}` which forces it open if checked.
  // Let's keep manual control for the collapsible, but highlight if checked.

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-4"
    >
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <Card className={cn("checklist-card overflow-hidden backdrop-blur-md bg-card/90", isChecked && "active border-l-primary")}>
          <div className="p-4 flex items-start gap-4">
            {/* Checkbox Area - Separate click handler */}
            <div 
              className={cn("mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors cursor-pointer shrink-0", 
                isChecked ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground text-transparent hover:border-primary")}
              onClick={(e) => {
                e.stopPropagation();
                onToggle(item.id);
              }}
            >
              <CheckCircle2 size={16} strokeWidth={3} />
            </div>

            {/* Content Area - Clicking title toggles open/close */}
            <div className="flex-1 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
              <h3 className={cn("text-xl font-bold leading-none mb-2", isChecked && "text-primary")}>{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </div>

            {/* Toggle Trigger */}
            <CollapsibleTrigger asChild>
              <button className="p-2 hover:bg-muted/20 rounded-full transition-colors shrink-0">
                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent>
            <div className="px-4 pb-4 space-y-4 pt-2 border-t border-border/30">
              {item.image && imageMap[item.image] && (
                <div className="rounded-lg overflow-hidden mb-4 border border-border/50 shadow-lg mt-2">
                  <img src={imageMap[item.image]} alt={item.title} className="w-full h-48 object-cover" />
                </div>
              )}

              {/* Correct Action */}
              <div className="bg-green-500/10 border-l-2 border-green-500 p-3 rounded-r-md">
                <div className="flex items-center gap-2 mb-1 text-green-400 font-bold">
                  <CheckCircle2 size={16} />
                  <span>{item.correct.label}</span>
                </div>
                <p className="text-sm text-green-100/80 pl-6">{item.correct.desc}</p>
              </div>

              {/* Common Errors */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                  <AlertTriangle size={14} /> 常见错误 & 物理原理
                </h4>
                {item.errors.map((error, idx) => (
                  <div key={idx} className="bg-destructive/10 border-l-2 border-destructive/50 p-3 rounded-r-md">
                    <p className="text-destructive font-semibold text-sm mb-1">{error.label}</p>
                    <div className="pl-0 text-sm space-y-1">
                      <p className="text-foreground/90"><span className="opacity-70 text-xs uppercase tracking-wider">现象:</span> {error.manifestation}</p>
                      <p className="text-muted-foreground text-xs"><span className="opacity-70 uppercase tracking-wider text-primary/80">原理:</span> {error.physics}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </motion.div>
  );
};
