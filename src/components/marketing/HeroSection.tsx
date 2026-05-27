"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-primary">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-[url('/hero-bg.jpg')] 
        bg-cover bg-center bg-no-repeat opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent font-medium text-sm mb-6 border border-accent/30">
            Shree Shankar Narayan Education Trust's
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold !text-white mb-6 leading-tight">
            Shankar Narayan College of B.Sc. (Information Technology)
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light italic">
            "Shaping Futures, Building Leaders"
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/admissions">
              <Button size="lg" className="w-full sm:w-auto bg-accent text-primary hover:bg-accent-hover font-semibold text-lg px-8">
                Apply Now
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white/10 font-semibold text-lg px-8">
                Explore Courses
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
