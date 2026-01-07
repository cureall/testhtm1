import React, { useState } from "react";
import { checklistData, practiceSteps, selfCheckLogic } from "@/data";
import { ChecklistCard } from "@/components/ChecklistCard";
import { ProgressBar } from "@/components/ProgressBar";
import heroImg from "@/assets/hero.jpg";
import { ChevronRight, Share2, Award, Zap, Activity, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (!checkedIds.includes(id)) {
      toast.success("Great! Keep it up!", {
        duration: 1500,
        position: "top-center",
        icon: <Zap className="text-yellow-400" />,
      });
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("链接已复制到剪贴板！");
  };

  return (
    <div className="min-h-screen pb-32">
      {/* Hero Section */}
      <div className="relative h-[300px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-10" />
        <img 
          src={heroImg} 
          alt="Table Tennis Forehand" 
          className="w-full h-full object-cover object-center opacity-80" 
        />
        <div className="absolute bottom-0 left-0 p-6 z-20 w-full max-w-md mx-auto">
          <Badge className="bg-primary text-primary-foreground mb-2 hover:bg-primary/90">Training Checklist</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg">
            正手拉攻球 <br/><span className="text-primary italic">Forehand Loop</span>
          </h1>
          <p className="text-gray-300 mt-2 text-sm max-w-xs backdrop-blur-sm bg-black/30 p-2 rounded">
            基于物理原理的进阶自我检查清单
          </p>
        </div>
        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute top-4 right-4 z-30 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white hover:bg-white/20"
          onClick={handleShare}
        >
          <Share2 size={18} />
        </Button>
      </div>

      <div className="max-w-md mx-auto px-4 mt-6 space-y-8">
        
        {/* Intro Stats */}
        <div className="grid grid-cols-3 gap-2">
           <div className="bg-card/50 backdrop-blur p-3 rounded-lg border border-border text-center">
             <Activity className="mx-auto text-primary mb-1" size={20} />
             <div className="text-xs text-muted-foreground">难度</div>
             <div className="font-bold">进阶</div>
           </div>
           <div className="bg-card/50 backdrop-blur p-3 rounded-lg border border-border text-center">
             <Zap className="mx-auto text-primary mb-1" size={20} />
             <div className="text-xs text-muted-foreground">核心</div>
             <div className="font-bold">发力</div>
           </div>
           <div className="bg-card/50 backdrop-blur p-3 rounded-lg border border-border text-center">
             <Award className="mx-auto text-primary mb-1" size={20} />
             <div className="text-xs text-muted-foreground">目标</div>
             <div className="font-bold">稳定</div>
           </div>
        </div>

        {/* Checklist Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded-full block"></span>
            动作要点 Check List
          </h2>
          <div className="space-y-2">
            {checklistData.map((item) => (
              <ChecklistCard
                key={item.id}
                item={item}
                isChecked={checkedIds.includes(item.id)}
                onToggle={toggleCheck}
              />
            ))}
          </div>
        </div>

        {/* Practice Guide */}
        <div className="bg-card/30 rounded-xl p-6 border border-border/50">
          <h2 className="text-xl font-bold mb-4 text-primary">线性派练习指引</h2>
          <div className="space-y-6 relative">
            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border/50"></div>
            {practiceSteps.map((step, idx) => (
              <div key={idx} className="relative pl-10">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-background border-2 border-primary text-[10px] flex items-center justify-center font-bold text-primary z-10">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-lg leading-none mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="pb-8">
          <h2 className="text-xl font-bold mb-4">自测逻辑 Troubleshooting</h2>
          <div className="grid gap-3">
            {selfCheckLogic.map((logic, idx) => (
              <div key={idx} className="bg-muted/20 p-4 rounded-lg border border-border/50">
                <h3 className="font-bold text-destructive mb-2 flex items-center gap-2">
                  <AlertTriangle size={16} /> {logic.condition}
                </h3>
                <ul className="space-y-1">
                  {logic.checks.map((check, cIdx) => (
                    <li key={cIdx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <ChevronRight size={14} className="mt-1 shrink-0 text-primary" />
                      {check}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProgressBar total={checklistData.length} current={checkedIds.length} />
    </div>
  );
}
