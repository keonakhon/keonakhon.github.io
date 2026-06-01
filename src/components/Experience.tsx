"use client";

import React from "react";
import { Briefcase, Calendar, MapPin, Building, Award } from "lucide-react";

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
    <section id="experience" className="py-24 bg-brand-darker/20 relative">
      {/* Background glow effects */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-brand-accent/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[-10%] w-[350px] h-[350px] bg-brand-accent-purple/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-20 max-w-2xl">
          <div className="text-xs font-mono text-brand-accent uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-brand-accent" />
            Career Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Professional Experience
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative timeline-line">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className={`relative mb-16 md:mb-20 flex flex-col md:flex-row ${
                  isEven ? "md:justify-start" : "md:justify-end"
                } items-start w-full animate-fade-in`}
              >
                {/* Timeline center node indicator */}
                <div className="absolute left-[16px] md:left-1/2 transform -translate-x-[9px] md:-translate-x-1/2 w-[20px] h-[20px] rounded-full border-[3px] border-brand-accent bg-brand-darker z-20 flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-accent" />
                </div>

                {/* Card wrapper */}
                <div
                  className={`w-full md:w-[calc(50%-32px)] pl-10 md:pl-0 ${
                    isEven ? "md:pr-10" : "md:pl-10"
                  }`}
                >
                  <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 hover:border-brand-accent/25 transition-all duration-300 shadow-xl relative overflow-hidden group">
                    {/* Glowing card ambient hover light */}
                    <div className="absolute -inset-[1px] bg-gradient-to-tr from-brand-accent/0 to-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl" />
                    
                    {/* Header: Period & Type */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-slate-300 text-xs font-mono">
                        <Calendar size={12} className="text-brand-accent" />
                        {exp.period}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-mono">
                        {exp.type}
                      </span>
                    </div>

                    {/* Role & Company info */}
                    <h3 className="text-xl font-bold text-white group-hover:text-brand-accent transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-400 mt-2 mb-5">
                      <span className="flex items-center gap-1">
                        <Building size={14} />
                        {exp.company}
                      </span>
                      <span className="text-slate-600 hidden sm:inline">•</span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </div>

                    {/* Core Duties */}
                    <ul className="space-y-3 mb-6">
                      {exp.points.map((point, ptIdx) => (
                        <li key={ptIdx} className="text-sm sm:text-base text-slate-300 leading-relaxed flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/60 mt-2 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Key Accomplishments */}
                    {exp.accomplishments && (
                      <div className="border-t border-white/5 pt-4 mb-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Award size={16} className="text-brand-accent" />
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                            Key Accomplishments
                          </h4>
                        </div>
                        <ul className="space-y-2">
                          {exp.accomplishments.map((acc, accIdx) => (
                            <li key={accIdx} className="text-sm text-slate-300 leading-relaxed flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-brand-accent-purple/80 mt-2 flex-shrink-0" />
                              <span>{acc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                      {exp.techTags.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-2 py-1 rounded bg-white/5 border border-white/5 text-slate-400 text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
