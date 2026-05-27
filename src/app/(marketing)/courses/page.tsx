import { CourseCard } from "@/components/marketing/CourseCard";
import { Monitor, Calculator, Briefcase, TrendingUp, Landmark, BookOpen, GraduationCap, Cpu } from "lucide-react";

export default function Courses() {
  const allCourses = [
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
    {
      title: "B.Com (Banking & Insurance)",
      duration: "3 Years (6 Semesters)",
      eligibility: "12th Commerce",
      icon: Landmark,
    },
    {
      title: "Bachelor of Commerce (B.Com)",
      duration: "3 Years (6 Semesters)",
      eligibility: "12th Commerce",
      icon: BookOpen,
    },
    {
      title: "M.Sc. Information Technology",
      duration: "2 Years (4 Semesters)",
      eligibility: "B.Sc. IT / CS or Equivalent",
      icon: Cpu,
    },
    {
      title: "Master of Commerce (M.Com)",
      duration: "2 Years (4 Semesters)",
      eligibility: "B.Com or Equivalent",
      icon: GraduationCap,
    },
  ];

  return (
    <div className="bg-muted/30 min-h-screen pb-20">
      <div className="bg-primary text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Academic Programs</h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto">
          Explore our wide range of undergraduate and postgraduate programs tailored for industry readiness.
        </p>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allCourses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
}
