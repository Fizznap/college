import { Building2, Library, Monitor, Trophy } from "lucide-react";

export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-primary text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Us</h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto">
          Learn about our rich history, visionary trust, and commitment to academic excellence.
        </p>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-5xl">
        {/* History and Trust */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our History & Trust</h2>
              <div className="w-16 h-1 bg-accent mb-6 rounded-full"></div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Established by the Shree Shankar Narayan Education Trust, the college has been a cornerstone of education in Bhayandar for over three decades. What started with a small batch of enthusiastic learners has now blossomed into a premier institution offering diverse programs in Arts, Commerce, and Information Technology.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our vision is to empower students through quality education, fostering innovation, and building leaders who will shape the future. The trust continues to invest in state-of-the-art infrastructure and highly qualified faculty to ensure our students receive the best possible academic experience.
              </p>
            </div>
            <div className="bg-muted/50 p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold font-serif text-primary mb-4">Vision & Mission</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0"></div>
                  <p className="text-sm text-muted-foreground">To be a center of excellence in education, promoting academic, cultural, and moral values.</p>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0"></div>
                  <p className="text-sm text-muted-foreground">To equip students with modern skills, particularly in IT and Management, making them industry-ready.</p>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0"></div>
                  <p className="text-sm text-muted-foreground">To foster an environment of inclusive learning and community service.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Principal's Message */}
        <section className="mb-20 bg-primary/5 rounded-2xl p-8 md:p-12 border border-primary/10">
          <h2 className="text-3xl font-serif font-bold text-primary mb-6 text-center">Principal's Message</h2>
          <div className="w-16 h-1 bg-accent mb-8 mx-auto rounded-full"></div>
          <blockquote className="text-center max-w-3xl mx-auto">
            <p className="text-lg md:text-xl font-serif text-foreground leading-relaxed mb-6 italic">
              "Education is not merely the accumulation of facts but the preparation of life itself. At Shankar Narayan College, we strive to ignite the spark of curiosity in our students. Our focus on cutting-edge IT and Commerce programs ensures that our graduates do not just find jobs, but create them."
            </p>
            <footer className="font-bold text-primary">Dr. V. N. Yadav</footer>
            <p className="text-sm text-muted-foreground font-medium">Principal</p>
          </blockquote>
        </section>

        {/* Infrastructure */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Campus Infrastructure</h2>
            <div className="w-16 h-1 bg-accent mb-6 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Library, title: "Modern Library", desc: "Vast collection of books, journals, and digital resources." },
              { icon: Monitor, title: "IT Labs", desc: "State-of-the-art computer labs with high-speed internet." },
              { icon: Building2, title: "Smart Classrooms", desc: "Air-conditioned, tech-enabled learning spaces." },
              { icon: Trophy, title: "Sports Complex", desc: "Facilities for indoor and outdoor sports and recreation." },
            ].map((facility, i) => (
              <div key={i} className="text-center p-6 border border-border rounded-xl hover:shadow-md transition-shadow">
                <div className="w-14 h-14 mx-auto bg-primary/5 text-primary flex items-center justify-center rounded-full mb-4">
                  <facility.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg text-primary mb-2">{facility.title}</h3>
                <p className="text-sm text-muted-foreground">{facility.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
