"use client";

import React, { useState } from "react";
import {
  Server,
  Database,
  Cpu,
  Layers,
  MessageSquare,
  Terminal,
} from "lucide-react";

type SkillCategory = {
  id: string;
  name: string;
  icon: React.ReactNode;
  skills: string[];
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const skillCategories: SkillCategory[] = [
    {
      id: "backend",
      name: "Backend & Systems",
      icon: <Server size={18} />,
      skills: [
        "Python",
        "Node.js",
        "Express.js",
        "Fastify",
        "GraphQL",
        "Apollo Server",
        "Pothos GraphQL",
        "RabbitMQ",
        "AWS S3",
        "TypeScript",
        "Jest",
        "Go",
        "Mongoose",
        "Prisma",
      ],
    },
    {
      id: "database",
      name: "Databases",
      icon: <Database size={18} />,
      skills: [
        "MongoDB",
        "Redis",
        "PostgreSQL",
        "Firebase Firestore",
        "SQLite",
      ],
    },
    {
      id: "ops",
      name: "Ops & Infrastructure",
      icon: <Cpu size={18} />,
      skills: [
        "Ubuntu & Debian",
        "Systemd",
        "Nginx",
        "Shell Scripting",
        "Docker",
        "Kubernetes",
        "Terraform",
        "Ansible",
      ],
    },
    {
      id: "frontend",
      name: "Frontend",
      icon: <Layers size={18} />,
      skills: [
        "React",
        "React Native",
        "Next.js",
        "Tailwind CSS",
        "JavaScript",
        "HTML5 & CSS3",
      ],
    },
    {
      id: "soft",
      name: "Soft Skills & Ops",
      icon: <MessageSquare size={18} />,
      skills: [
        "User Story Mapping",
        "Problem Solving",
        "Project Management",
        "AGILE / Scrum",
        "JIRA",
        "Canva",
        "Miro",
        "Metabase",
      ],
    },
  ];

  const filteredCategories =
    activeTab === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-[40%] left-[-10%] w-[300px] h-[300px] bg-brand-accent/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[350px] h-[350px] bg-brand-accent-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <div className="text-xs font-mono text-brand-accent uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-brand-accent" />
            Specialization
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technical Skillset
          </h2>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-white/5 pb-6">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border cursor-pointer ${
              activeTab === "all"
                ? "bg-brand-accent text-white border-brand-accent shadow-md shadow-brand-accent/15"
                : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border-transparent"
            }`}
          >
            <Terminal size={16} />
            All Skills
          </button>

          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border cursor-pointer ${
                activeTab === category.id
                  ? "bg-brand-accent text-white border-brand-accent shadow-md shadow-brand-accent/15"
                  : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border-transparent"
              }`}
            >
              {category.icon}
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="glass-panel p-8 rounded-3xl border border-white/5 shadow-xl hover:border-brand-accent/20 transition-all duration-300 flex flex-col h-full group"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-accent/10 border border-brand-accent/20 text-brand-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {category.name}
                </h3>
              </div>

              {/* Skill Badges List */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/10 text-xs sm:text-sm font-mono tracking-wide transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
