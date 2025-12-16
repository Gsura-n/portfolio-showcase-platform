"use client";

import { Hero } from "@/components/cinematic/Hero";
import { SpotlightCard } from "@/components/cinematic/SpotlightCard";
import { Timeline } from "@/components/cinematic/Timeline";
import { CinematicRow } from "@/components/cinematic/CinematicRow";

export default function Home() {
  const projects = [
    { title: "Salesforce CRM Migration", category: "Cloud Architecture" },
    { title: "Zero-Trust Security Pilot", category: "Cybersecurity" },
    { title: "Apex Automation Bot", category: "Salesforce Dev" },
    { title: "Penetration Testing Lab", category: "Ethical Hacking" },
    { title: "React + Next.js Portfolio", category: "Frontend" },
  ];

  const skills = [
    { title: "Apex Triggers", category: "Backend" },
    { title: "LWC Components", category: "Frontend" },
    { title: "Network Security", category: "SecOps" },
    { title: "Python Scripting", category: "Automation" },
  ];

  const experience = [
    {
      year: "2023 - Present",
      role: "Senior Salesforce Developer",
      company: "TechCorp Global",
      description: "Led the migration of 50k+ users to Lightning Experience. Implemented CI/CD pipelines using Jenkins and SFDX."
    },
    {
      year: "2021 - 2023",
      role: "Cybersecurity Analyst",
      company: "SecureNet Systems",
      description: "Conducted penetration testing on enterprise web apps. Reduced vulnerability response time by 40%."
    },
    {
      year: "2019 - 2021",
      role: "Junior Developer",
      company: "StartUp Inc",
      description: "Built custom Apex controllers and Visualforce pages. Maintained 99.9% uptime for client portals."
    }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground pb-20 overflow-x-hidden">
      <Hero />

      {/* Content Rows */}
      <div className="space-y-12 -mt-20 relative z-20">

        <CinematicRow title="Featured Projects">
          {projects.map((p, i) => (
            <SpotlightCard key={i} title={p.title} category={p.category} />
          ))}
        </CinematicRow>

        <CinematicRow title="Top Skills">
          {skills.map((s, i) => (
            <SpotlightCard key={i} title={s.title} category={s.category} />
          ))}
          {skills.map((s, i) => (
            <SpotlightCard key={`dup-${i}`} title={s.title} category={s.category} />
          ))}
        </CinematicRow>

        {/* Timeline Section */}
        <div className="space-y-8 max-w-4xl px-8 md:px-16 pt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white/90">Career Trajectory</h2>
          <Timeline items={experience} />
        </div>
      </div>
    </main>
  );
}
