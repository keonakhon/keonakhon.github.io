"use client";

import React from "react";
import { User, MapPin, Calendar, Globe2, Award, Heart } from "lucide-react";

export default function About() {
  const personalInfo = [
    { icon: <MapPin className="text-brand-accent" size={20} />, label: "Location", value: "Vientiane Capital, Lao PDR" },
    { icon: <Calendar className="text-brand-accent-purple" size={20} />, label: "Date of Birth", value: "4th Jan 1994" },
    { icon: <Globe2 className="text-brand-accent-emerald" size={20} />, label: "Languages", value: "Lao (Native), Thai (Fluent), English (Upper-Int), Japanese (Intermediate)" },
  ];

  return (
    <section id="about" className="py-24 bg-brand-darker/40 border-y border-white/5 relative">
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] rounded-full bg-brand-accent-purple/5 blur-[90px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <div className="text-xs font-mono text-brand-accent uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-brand-accent" />
            Profile Summary
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Summary Box */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-xl relative overflow-hidden h-full flex flex-col justify-center">
              {/* Highlight background light */}
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-bl from-brand-accent/5 to-transparent blur-3xl pointer-events-none" />
              
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Keonakhon Kawan</h3>
                  <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Senior Software Engineer</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed font-sans">
                <p>
                  Highly motivated and detail-oriented software developer with{" "}
                  <span className="text-white font-semibold">6 years of experience</span> designing,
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
              <div className="glass-panel p-6 rounded-2xl border border-white/5 text-center flex flex-col items-center justify-center hover:border-brand-accent/25 transition-colors duration-300">
                <Award className="text-brand-accent mb-2" size={24} />
                <span className="text-2xl font-bold text-white font-mono">6+</span>
                <span className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">Years Exp</span>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 text-center flex flex-col items-center justify-center hover:border-brand-accent-purple/25 transition-colors duration-300">
                <Heart className="text-brand-accent-purple mb-2" size={24} />
                <span className="text-2xl font-bold text-white font-mono">10+</span>
                <span className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">Projects Done</span>
              </div>
            </div>

            {/* Info Cards */}
            <div className="glass-panel p-8 rounded-3xl border border-white/5 shadow-xl flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-bold text-white mb-6 font-sans border-b border-white/5 pb-4">
                Personal Information
              </h3>
              <div className="space-y-6">
                {personalInfo.map((info, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5">
                      {info.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">{info.label}</p>
                      <p className="text-sm sm:text-base font-medium text-white break-words">{info.value}</p>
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
