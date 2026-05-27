import { HeroSection } from "@/components/marketing/HeroSection";
import { StatsBanner } from "@/components/marketing/StatsBanner";
import { CourseCard } from "@/components/marketing/CourseCard";
import { TestimonialCarousel } from "@/components/marketing/TestimonialCarousel";
import { Monitor, Calculator, Briefcase, TrendingUp, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  const popularCourses = [
    {
      title: "B.Sc. Information Technology",
      duration: "3 Years (6 Semesters)",
      eligibility: "12th Science / Commerce with Math",
      icon: Monitor,
    },
    {
      title: "B.Sc. Computer Science",
      duration: "3 Years (6 Semesters)",
      eligibility: "12th Science with Math",
      icon: Calculator,
    },
    {
      title: "Bachelor of Management Studies",
      duration: "3 Years (6 Semesters)",
      eligibility: "12th from any stream",
      icon: Briefcase,
    },
    {
      title: "B.Com (Accounting & Finance)",
      duration: "3 Years (6 Semesters)",
      eligibility: "12th Commerce",
      icon: TrendingUp,
    },
  ];

  const newsEvents = [
    {
      date: "Oct 15, 2024",
      title: "TechFest 2024 Registration Open",
      description: "Join the biggest annual technology festival at our campus. Various competitions and seminars await.",
      category: "Event",
    },
    {
      date: "Oct 10, 2024",
      title: "Campus Placement Drive",
      description: "TCS and Infosys are visiting for the campus placement drive for final year B.Sc. IT and CS students.",
      category: "Placement",
    },
    {
      date: "Oct 05, 2024",
      title: "Semester 5 Exam Timetable",
      description: "The timetable for Semester 5 university examinations has been released on the student portal.",
      category: "Academic",
    },
  ];

  return (
    <>
      <HeroSection />
      <StatsBanner />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
              Welcome to Shankar Narayan College
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-8 rounded-full"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Established with a vision to provide quality education, Shree Shankar Narayan Education Trust's college has been a beacon of learning in Bhayandar. We focus on holistic development, academic excellence, and preparing our students to be future leaders in their respective fields.
            </p>
          </div>
          <div className="text-center">
            <Link href="/about">
              <Button variant="outline" className="font-semibold">
                Read Our History
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                Popular Courses
              </h2>
              <div className="w-20 h-1 bg-accent mb-6 rounded-full"></div>
              <p className="text-muted-foreground">
                Discover our range of undergraduate and postgraduate programs designed to equip you with industry-relevant skills.
              </p>
            </div>
            <Link href="/courses">
              <Button variant="default" className="flex items-center gap-2">
                View All Courses
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCourses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              News & Events
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6 rounded-full"></div>
            <p className="text-muted-foreground">
              Stay updated with the latest happenings, academic announcements, and upcoming events at the campus.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {newsEvents.map((item, index) => (
              <div key={index} className="bg-white border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted text-xs font-semibold text-primary">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-serif text-primary mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <Link href="#" className="text-sm font-semibold text-primary hover:text-accent flex items-center gap-1 transition-colors mt-auto inline-block">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Student Voices
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          </div>
          
          <TestimonialCarousel />
        </div>
      </section>
    </>
  );
}
