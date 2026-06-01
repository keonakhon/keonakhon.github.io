"use client";

import React from "react";
import { GraduationCap, Calendar, BookOpen, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-brand-darker/40 border-y border-white/5 relative">
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] rounded-full bg-brand-accent/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <div className="text-xs font-mono text-brand-accent uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-brand-accent" />
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education
          </h2>
        </div>

        {/* Education Content Grid */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 hover:border-brand-accent/25 transition-all duration-300 shadow-xl relative overflow-hidden group">
            {/* Glowing card border hover effect */}
            <div className="absolute -inset-[1px] bg-gradient-to-tr from-brand-accent-purple/0 to-brand-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              
              {/* Institution and icon */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-accent-purple/10 border border-brand-accent-purple/20 text-brand-accent-purple flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-brand-accent-purple transition-colors duration-300">
                    Soutsaka College
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">Vientiane, Lao PDR</p>
                </div>
              </div>

              {/* Date Badge */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-slate-300 text-sm font-mono self-start sm:self-center">
                <Calendar size={14} className="text-brand-accent-purple" />
                2012 - 2016
              </span>
            </div>

            {/* Degree Title */}
            <div className="mb-6 flex items-center gap-2.5">
              <Award size={18} className="text-brand-accent-emerald" />
              <h4 className="text-lg sm:text-xl font-semibold text-slate-200">
                Bachelor&apos;s Degree in Computer Science
              </h4>
            </div>

            {/* Details */}
            <div className="border-t border-white/5 pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <BookOpen size={16} className="text-brand-accent/80 mt-1 flex-shrink-0" />
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                    Core Coursework &amp; Competencies
                  </h5>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Focused on fundamental computer science principles including Advanced Programming Models, Algorithms &amp; Data Structures, Database Design (relational schemas, SQL optimization), Computer Networks, and Software Engineering methodologies.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
