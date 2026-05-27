import { CheckCircle2, AlertCircle, Lock, FileText, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StepCardProps {
  step: string;
  title: string;
  status: "completed" | "pending" | "locked";
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

export function StepCard({
  step,
  title,
  status,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction
}: StepCardProps) {
  const isCompleted = status === "completed";
  const isPending = status === "pending";
  const isLocked = status === "locked";

  return (
    <div className={`p-6 rounded-xl border transition-all ${
      isCompleted ? "bg-green-50/50 border-green-200" :
      isPending ? "bg-amber-50/50 border-amber-200 shadow-sm" :
      "bg-muted/50 border-border opacity-70"
    }`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
            isCompleted ? "bg-green-100 text-green-600" :
            isPending ? "bg-amber-100 text-amber-600" :
            "bg-muted text-muted-foreground"
          }`}>
            {isCompleted && <CheckCircle2 className="w-6 h-6" />}
            {isPending && <AlertCircle className="w-6 h-6" />}
            {isLocked && <Lock className="w-6 h-6" />}
          </div>
          
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider mb-1 block ${
              isCompleted ? "text-green-600/80" :
              isPending ? "text-amber-600/80" :
              "text-muted-foreground"
            }`}>
              Step {step}
            </span>
            <h3 className={`text-lg font-bold ${isLocked ? "text-muted-foreground" : "text-foreground"}`}>
              {title}
            </h3>
            
            <div className="mt-2 flex items-center gap-2">
              <span className="text-sm text-muted-foreground font-medium">Status:</span>
              <span className={`text-sm font-bold flex items-center gap-1 ${
                isCompleted ? "text-green-600" :
                isPending ? "text-amber-600" :
                "text-muted-foreground"
              }`}>
                {isCompleted && "Paid/Submitted"}
                {isPending && "Pending"}
                {isLocked && "Locked"}
                {isCompleted && <CheckCircle2 className="w-4 h-4" />}
                {isPending && <AlertCircle className="w-4 h-4" />}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4 md:mt-0">
          {secondaryActionLabel && onSecondaryAction && !isLocked && (
            <Button 
              variant="outline" 
              onClick={onSecondaryAction}
              className={isCompleted ? "border-green-300 text-green-700 hover:bg-green-100" : ""}
            >
              <FileText className="w-4 h-4 mr-2" />
              {secondaryActionLabel}
            </Button>
          )}
          
          {actionLabel && onAction && !isLocked && (
            <Button 
              onClick={onAction}
              className={isPending ? "bg-accent text-primary hover:bg-accent-hover shadow-md" : ""}
              variant={isCompleted ? "outline" : "default"}
            >
              {isPending && <CreditCard className="w-4 h-4 mr-2" />}
              {actionLabel}
            </Button>
          )}
        </div>
        
      </div>
    </div>
  );
}
