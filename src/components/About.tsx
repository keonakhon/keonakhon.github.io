"use client";

import React from "react";
import { User, MapPin, Calendar, Globe2, Award, Heart } from "lucide-react";

export default function About() {
  const personalInfo = [
    { icon: <MapPin className="text-accent" size={20} />, label: "Location", value: "Vientiane Capital, Lao PDR" },
    { icon: <Calendar className="text-highlight" size={20} />, label: "Date of Birth", value: "4th Jan 1994" },
    { icon: <Globe2 className="text-accent-alt" size={20} />, label: "Languages", value: "Lao (Native), Thai (Fluent), English (Upper-Int), Japanese (Intermediate)" },
  ];

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
            Profile Summary
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            About Me
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Summary Box */}
          <div className="lg:col-span-7">
            <div className="bg-surface p-8 sm:p-10 rounded-xl border border-line h-full">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-canvas border border-line flex items-center justify-center text-accent">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink mb-1">Keonakhon Kawan</h3>
                  <p className="text-xs text-muted font-mono uppercase tracking-wider">Senior Software Engineer</p>
                </div>
              </div>

              <div className="space-y-4 text-copy text-base sm:text-lg leading-relaxed">
                <p>
                  Highly motivated and detail-oriented software developer with{" "}
                  <span className="text-ink font-semibold">6 years of experience</span> designing,
                  developing, and maintaining robust software applications. With a strong growth mindset and a passion for self-directed learning, I have become proficient in multiple programming languages, frameworks, and system architectures.
                </p>
                <p>
                  I specialize in building scalable backends, redesigning databases for high-performance usage, and automating cloud and server environments. My technical background is complemented by a track record of collaborative teamwork, helping cross-functional teams translate complex business needs into precise technical blueprints.
                </p>
                <p>
                  Driven by problem-solving, I aim to leverage my skills and deep experience in modern software architectures to design state-of-the-art applications that deliver clean, real-world value.
                </p>
              </div>
            </div>
          </div>

          {/* Personal Info Box */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface p-6 rounded-xl border border-line text-center flex flex-col items-center justify-center">
                <Award className="text-accent mb-2" size={24} />
                <span className="text-2xl font-bold text-ink font-mono">6+</span>
                <span className="text-xs text-muted mt-1 uppercase tracking-wider font-mono">Years Exp</span>
              </div>
              <div className="bg-surface p-6 rounded-xl border border-line text-center flex flex-col items-center justify-center">
                <Heart className="text-highlight mb-2" size={24} />
                <span className="text-2xl font-bold text-ink font-mono">10+</span>
                <span className="text-xs text-muted mt-1 uppercase tracking-wider font-mono">Projects Done</span>
              </div>
            </div>

            {/* Info Cards */}
            <div className="bg-surface p-8 rounded-xl border border-line flex-1">
              <h3 className="text-lg font-bold text-ink mb-6 border-b border-line pb-4">
                Personal Information
              </h3>
              <div className="space-y-6">
                {personalInfo.map((info, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-canvas flex items-center justify-center flex-shrink-0 border border-line">
                      {info.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono text-muted uppercase tracking-wider mb-1">{info.label}</p>
                      <p className="text-sm sm:text-base font-medium text-ink break-words">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
