"use client";

import { StepCard } from "@/components/portal/StepCard";
import { User, Book, Calendar, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const studentInfo = {
    name: "John Doe",
    id: "SNC-2024-0892",
    class: "F.Y. B.Sc. IT",
    section: "A",
    academicYear: "2024-2025",
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Alert Banner */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg shadow-sm flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-amber-800 font-bold text-sm">Action Required</h4>
          <p className="text-amber-700 text-sm mt-1">
            Application submitted successfully! Please complete your academic fees payment to confirm your admission.
          </p>
        </div>
      </div>

      {/* Student Info Card */}
      <div className="bg-white rounded-xl shadow-sm border border-border p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-2xl font-serif font-bold text-primary mb-1">
              Welcome, {studentInfo.name}
            </h1>
            <p className="text-muted-foreground font-medium">Student ID: {studentInfo.id}</p>
          </div>
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <User className="w-8 h-8" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
              <Book className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Class</p>
              <p className="font-semibold text-foreground">{studentInfo.class}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Section</p>
              <p className="font-semibold text-foreground">{studentInfo.section}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Academic Year</p>
              <p className="font-semibold text-foreground">{studentInfo.academicYear}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Checklist */}
      <div className="bg-white rounded-xl shadow-sm border border-border p-6 md:p-8">
        <h2 className="text-xl font-bold font-serif text-primary mb-6">Registration Checklist</h2>
        
        <div className="space-y-4">
          <StepCard 
            step="01"
            title="Registration Fees"
            status="completed"
          />
          
          <StepCard 
            step="02"
            title="Application Form"
            status="completed"
            secondaryActionLabel="Print Form"
            onSecondaryAction={() => alert("Printing Application Form...")}
          />
          
          <StepCard 
            step="03"
            title="Academic Fees"
            status="pending"
            actionLabel="Pay Fees"
            onAction={() => router.push("/portal/fees")}
          />
        </div>
      </div>
      
    </div>
  );
}
