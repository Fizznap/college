import Link from "next/link";
import { Clock, GraduationCap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseCardProps {
  title: string;
  duration: string;
  eligibility: string;
  icon: React.ElementType;
}

export function CourseCard({ title, duration, eligibility, icon: Icon }: CourseCardProps) {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="w-12 h-12 rounded-lg bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-serif font-bold text-primary mb-4 leading-tight">
          {title}
        </h3>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
            <div>
              <span className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Duration</span>
              <span className="text-sm font-medium text-foreground">{duration}</span>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
            <div>
              <span className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Eligibility</span>
              <span className="text-sm font-medium text-foreground line-clamp-2">{eligibility}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-border bg-muted/30 mt-auto">
        <Link href="/courses">
          <Button variant="ghost" className="w-full justify-between group-hover:text-accent group-hover:bg-accent/10">
            Know More
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
