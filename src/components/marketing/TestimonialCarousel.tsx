"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "The B.Sc. IT program here gave me the perfect foundation for my career as a software developer. The faculty is incredibly supportive and the labs are top-notch.",
    author: "Aditi Sharma",
    role: "B.Sc. IT Alumni, Class of 2023",
    company: "Software Engineer at TechCorp",
  },
  {
    id: 2,
    quote: "Shankar Narayan College provides an environment that balances academics with extracurricular activities. The campus placements are excellent.",
    author: "Rahul Verma",
    role: "BMS Alumni, Class of 2022",
    company: "Marketing Manager at Innovate",
  },
  {
    id: 3,
    quote: "The infrastructure and dedicated teaching staff make complex subjects easy to understand. I highly recommend the B.Sc. CS course.",
    author: "Priya Patel",
    role: "Current Student, B.Sc. CS",
    company: "Third Year",
  },
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative max-w-4xl mx-auto px-12">
      <div className="absolute top-0 left-0 text-accent/20">
        <Quote className="w-20 h-20 rotate-180" />
      </div>
      
      <div className="overflow-hidden relative min-h-[250px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="text-center z-10"
          >
            <p className="text-xl md:text-2xl font-serif text-foreground leading-relaxed mb-8 italic">
              "{testimonials[currentIndex].quote}"
            </p>
            <div>
              <h4 className="text-lg font-bold text-primary">{testimonials[currentIndex].author}</h4>
              <p className="text-sm font-medium text-muted-foreground">{testimonials[currentIndex].role}</p>
              <p className="text-sm text-accent font-medium mt-1">{testimonials[currentIndex].company}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-primary hover:bg-muted transition-colors shadow-sm"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-primary hover:bg-muted transition-colors shadow-sm"
        aria-label="Next testimonial"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              idx === currentIndex ? "bg-accent w-6" : "bg-border hover:bg-muted-foreground/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
