"use client";

import React from "react";
import { Calendar, MapPin, Building, Award } from "lucide-react";

type ExperienceItem = {
  company: string;
  location: string;
  role: string;
  period: string;
  type: string;
  points: string[];
  accomplishments?: string[];
  techTags: string[];
};

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      company: "Anousith Express",
      location: "Laos - Express Delivery",
      role: "Software Developer",
      period: "Jun 2026 - Present",
      type: "Full-Time",
      points: [
        "Leading backend development for the company's Point-of-Sale (POS) and E-commerce platforms.",
      ],
      techTags: ["Backend Development", "POS Systems", "E-commerce", "System Architecture", "Team Leadership"],
    },
    {
      company: "Magic Tech Solution",
      location: "Thailand (Remote) - Software House",
      role: "Software Developer",
      period: "Mar 2023 - Jun 2024",
      type: "Remote",
      points: [
        "Architected and implemented the core backend services for a high-performance Warehouse Management System (WMS).",
        "Designed and built custom Linux distribution security packages utilizing Python and YARA rules to inspect and search file systems for active malware threats.",
      ],
      techTags: ["Python", "Node.js", "Linux", "YARA Rules", "Backend Security", "System Architecture"],
    },
    {
      company: "DroppinX",
      location: "Laos - E-commerce",
      role: "Technology Project Manager",
      period: "Sep 2021 - Feb 2022",
      type: "Full-Time",
      points: [
        "Orchestrated cross-functional task management and sprint cycles for the developer team, aligning execution with business development goals to hit critical release targets.",
        "Monitored project budgets, managed timelines, and facilitated strategic communication channels with external vendor teams and partners.",
        "Prepared comprehensive tech roadmap reports and delivery timelines for investors, C-suite executives, and department leads.",
      ],
      techTags: ["Project Management", "Agile & Scrum", "JIRA", "Budgeting", "Roadmapping", "Team Leadership"],
    },
    {
      company: "GOTEDDY",
      location: "Laos - Food, Grocery & Parcel Delivery",
      role: "Software Developer",
      period: "Nov 2018 - May 2021",
      type: "Full-Time",
      points: [
        "Joined as a Frontend Developer 3 months prior to product launch; engineered the operational Web Dashboard and built vital core features for User and Rider applications using React and React Native.",
        "Transitioned to Backend Developer in July 2019 to lead the migration of legacy client-side business logic into microservices, resulting in optimized latency and reliability.",
        "Redesigned central database schemas, simplified RESTful API endpoints, and refactored older codebases to boost maintainability.",
      ],
      accomplishments: [
        "Led backend engineering for GOTEDDY Groceries (Teddy Shop), opening new food, grocery, and pharmacy channels.",
        "Drove GOTEDDY's service area expansion by shipping regional features beyond Vientiane Capital into Savannakhet and Champasak.",
        "Spearheaded reward programs (Teddy Point system), logistics modules (Teddy Ship), third-party aggregations (MFood API), and payment integrations with BCEL.",
      ],
      techTags: ["React Native", "React", "Node.js", "Express.js", "Databases", "Payment Integration", "APIs"],
    },
    {
      company: "Dexter ICT & Graphic Design",
      location: "Laos - IT Solution",
      role: "Junior Web Developer",
      period: "Apr 2018 - Nov 2018",
      type: "Full-Time",
      points: [
        "Rebuilt and upgraded the ITCorner e-commerce hub by integrating Woocommerce, payment workflows, and customized order fulfillment models.",
        "Authored detailed user guides and conducted system training for client support and operations teams.",
        "Crafted custom administrative control panels and user guides for the Vanniyom Wine & Liquor Store dashboard.",
      ],
      techTags: ["PHP", "WordPress", "WooCommerce", "MySQL", "Technical Writing", "Front-end Dev"],
    },
    {
      company: "Digital Monkey",
      location: "Laos - Digital Agency",
      role: "Junior Web Developer",
      period: "Mar 2017 - Aug 2017",
      type: "Full-Time",
      points: [
        "Developed and maintained the responsive public website for COPE Laos, an NGO helping UXO survivors, ensuring clean cross-browser layouts and accessibility.",
        "Assisted in development processes for the Laos Ford City digital operations interface.",
        "Wrote detailed user guides and led knowledge transfers for client content managers.",
      ],
      techTags: ["HTML5", "CSS3", "JavaScript", "WordPress", "Customer Training", "Web Admin"],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-canvas-deep border-y border-line">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
            Career Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Professional Experience
          </h2>
        </div>

        {/* Timeline */}
        <ol className="relative border-l border-line ml-2">
          {experiences.map((exp, index) => (
            <li key={index} className="relative pl-8 sm:pl-10 pb-12 last:pb-0">
              {/* Timeline node */}
              <span
                className={`absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full border-2 ${
                  index === 0 ? "bg-accent border-accent" : "bg-canvas-deep border-line-strong"
                }`}
              />

              <div className="bg-surface p-6 sm:p-8 rounded-xl border border-line">
                {/* Header: Period & Type */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-copy text-xs font-mono">
                    <Calendar size={12} className="text-accent" />
                    {exp.period}
                  </span>
                  <span className="px-2 py-0.5 rounded border border-line text-muted text-xs font-mono">
                    {exp.type}
                  </span>
                </div>

                {/* Role & Company info */}
                <h3 className="text-xl font-bold text-ink">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted mt-2 mb-5">
                  <span className="flex items-center gap-1">
                    <Building size={14} />
                    {exp.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                </div>

                {/* Core Duties */}
                <ul className="space-y-3 mb-6">
                  {exp.points.map((point, ptIdx) => (
                    <li key={ptIdx} className="text-sm sm:text-base text-copy leading-relaxed flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Key Accomplishments */}
                {exp.accomplishments && (
                  <div className="border-t border-line pt-4 mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Award size={16} className="text-accent" />
                      <h4 className="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                        Key Accomplishments
                      </h4>
                    </div>
                    <ul className="space-y-2">
                      {exp.accomplishments.map((acc, accIdx) => (
                        <li key={accIdx} className="text-sm text-copy leading-relaxed flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-highlight mt-2.5 flex-shrink-0" />
                          <span>{acc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-line">
                  {exp.techTags.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2 py-1 rounded bg-canvas border border-line text-copy text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
