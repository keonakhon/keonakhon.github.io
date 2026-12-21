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
        "Nest.js",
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
        "Drizzle",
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
        "Microservices",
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
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
            Specialization
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Technical Skillset
          </h2>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-line pb-6">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex items-center gap-2 px-5 min-h-11 rounded-lg text-sm font-medium transition-colors border cursor-pointer ${
              activeTab === "all"
                ? "bg-accent text-on-accent border-accent"
                : "bg-surface hover:bg-surface-raised text-copy hover:text-ink border-line"
            }`}
          >
            <Terminal size={16} />
            All Skills
          </button>

          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center gap-2 px-5 min-h-11 rounded-lg text-sm font-medium transition-colors border cursor-pointer ${
                activeTab === category.id
                  ? "bg-accent text-on-accent border-accent"
                  : "bg-surface hover:bg-surface-raised text-copy hover:text-ink border-line"
              }`}
            >
              {category.icon}
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="bg-surface p-8 rounded-xl border border-line flex flex-col h-full"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6 border-b border-line pb-4">
                <div className="w-10 h-10 rounded-lg bg-canvas border border-line text-accent flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-ink tracking-tight">
                  {category.name}
                </h3>
              </div>

              {/* Skill Badges List */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1.5 rounded-md bg-canvas border border-line text-copy text-xs sm:text-sm font-mono"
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
