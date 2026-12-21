"use client";

import React from "react";
import { GraduationCap, Calendar, BookOpen, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
            Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Education
          </h2>
        </div>

        {/* Education Card */}
        <div className="bg-surface rounded-xl border border-line grid grid-cols-1 lg:grid-cols-12">

          {/* Institution, date and degree */}
          <div className="lg:col-span-5 p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-line">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-lg bg-canvas border border-line text-accent flex items-center justify-center flex-shrink-0">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-ink">
                  Soutsaka College
                </h3>
                <p className="text-sm text-muted mt-0.5">Vientiane, Lao PDR</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 mb-3">
              <Award size={18} className="text-accent-alt" />
              <h4 className="text-lg sm:text-xl font-semibold text-ink">
                Bachelor&apos;s Degree in Computer Science
              </h4>
            </div>

            <span className="inline-flex items-center gap-1.5 text-copy text-sm font-mono">
              <Calendar size={14} className="text-accent" />
              2012 - 2016
            </span>
          </div>

          {/* Coursework */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex items-start gap-3">
            <BookOpen size={16} className="text-accent mt-1 flex-shrink-0" />
            <div>
              <h5 className="text-xs font-mono uppercase tracking-wider text-muted font-semibold mb-2">
                Core Coursework &amp; Competencies
              </h5>
              <p className="text-sm sm:text-base text-copy leading-relaxed">
                Focused on fundamental computer science principles including Advanced Programming Models, Algorithms &amp; Data Structures, Database Design (relational schemas, SQL optimization), Computer Networks, and Software Engineering methodologies.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
