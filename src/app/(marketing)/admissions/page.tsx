"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CalendarDays, CheckCircle2, FileText, UserPlus, ArrowRight, BookOpen, GraduationCap, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Admissions() {
  const steps = [
    { 
      icon: UserPlus, 
      title: "Online Registration", 
      desc: "Start by registering on the University portal to generate your 16-digit Pre-Enrollment Number (PRN).",
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    { 
      icon: FileText, 
      title: "Application Form", 
      desc: "Log into the EduPro student portal using your PRN and fill out the college-specific admission form with your details.",
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    { 
      icon: CheckCircle2, 
      title: "Merit List Allocation", 
      desc: "Check the merit lists published on our website. Seats are allocated strictly based on HSC scores and reservation criteria.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-100"
    },
    { 
      icon: CalendarDays, 
      title: "Document Verification", 
      desc: "Visit the college campus with original documents for physical verification and pay your academic fees to secure your seat.",
      color: "text-amber-600",
      bgColor: "bg-amber-100"
    },
  ];

  return (
    <div className="bg-white pb-20 overflow-hidden">
      {/* Hero Section */}
      <div className="relative bg-primary text-white py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent text-sm font-bold tracking-wider uppercase mb-6">
            Admissions 2024-25
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Join Our Community</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Your journey to academic excellence and professional success begins right here. Follow our streamlined admission process.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* Main Content - Admission Process */}
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">Step-by-Step Process</h2>
              <div className="w-20 h-1.5 bg-accent mb-12 rounded-full"></div>
            </motion.div>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[1.75rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border before:via-border before:to-transparent">
              {steps.map((step, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.15 }}
                  key={idx} 
                  className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  
                  {/* Timeline Node */}
                  <div className={`flex items-center justify-center w-14 h-14 rounded-full border-4 border-white ${step.bgColor} ${step.color} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10 relative`}>
                    <step.icon className="w-6 h-6" />
                    <div className="absolute -inset-2 rounded-full border border-current opacity-20 animate-[spin_10s_linear_infinite]" />
                  </div>
                  
                  {/* Content Card */}
                  <div className="w-[calc(100%-4.5rem)] md:w-[calc(50%-3.5rem)] bg-white p-6 md:p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group-hover:-translate-y-1">
                    <h3 className="font-bold text-xl text-primary mb-3 flex items-center gap-3">
                      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-muted text-muted-foreground text-sm">0{idx + 1}</span>
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Eligibility Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-24 grid sm:grid-cols-2 gap-6"
            >
              <div className="sm:col-span-2">
                <h2 className="text-3xl font-serif font-bold text-primary mb-4">Eligibility Criteria</h2>
                <p className="text-muted-foreground mb-8">Ensure you meet the standard requirements before initiating the application process.</p>
              </div>

              <div className="bg-primary/5 border border-primary/10 p-8 rounded-2xl">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">B.Sc. IT & CS</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Passed H.S.C. (12th) from Science or Commerce stream with Mathematics as a compulsory subject. Minimum 45% marks for Open Category (40% for Reserved Category).
                </p>
              </div>

              <div className="bg-accent/10 border border-accent/20 p-8 rounded-2xl">
                <div className="w-12 h-12 bg-accent/20 text-accent-hover rounded-xl flex items-center justify-center mb-6">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">BMS, BAF, BBI</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Passed H.S.C. (12th) from any recognized board in any stream. Minimum 45% marks for Open Category (40% for Reserved Category).
                </p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24 self-start">
            
            {/* CTA Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-primary text-white p-8 rounded-3xl shadow-xl relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              <h3 className="text-2xl font-bold font-serif mb-3 relative z-10">Ready to Apply?</h3>
              <p className="text-white/80 mb-8 relative z-10 leading-relaxed">
                Access the EduPro student portal to start your application form, upload documents, and track your admission status.
              </p>
              <Link href="/portal" className="relative z-10 block">
                <Button size="lg" className="w-full bg-accent text-primary hover:bg-accent-hover font-bold shadow-lg shadow-accent/20">
                  Go to Student Portal
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            {/* Important Dates */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-border bg-muted/20 p-8 rounded-3xl"
            >
              <h3 className="text-xl font-bold font-serif text-primary mb-6 flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-accent" />
                Important Dates
              </h3>
              <ul className="space-y-5">
                <li className="flex flex-col border-b border-border pb-4">
                  <span className="text-sm font-medium text-muted-foreground mb-1">Online Registration Begins</span>
                  <span className="font-bold text-primary text-lg">May 25, 2024</span>
                </li>
                <li className="flex flex-col border-b border-border pb-4">
                  <span className="text-sm font-medium text-muted-foreground mb-1">First Merit List Release</span>
                  <span className="font-bold text-primary text-lg">June 10, 2024</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground mb-1">Commencement of Classes</span>
                  <span className="font-bold text-primary text-lg">July 1, 2024</span>
                </li>
              </ul>
            </motion.div>

            {/* Help Block */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-primary/5 text-primary rounded-full flex items-center justify-center shrink-0">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Need Help?</h4>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  Contact Admissions Office
                </Link>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  );
}
