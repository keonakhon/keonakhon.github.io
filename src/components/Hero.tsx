"use client";

import React from "react";
import Image from "next/image";
import { Mail, Phone, ArrowRight, FileText } from "lucide-react";

export default function Hero() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Decorative background glows */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-brand-accent/15 blur-[80px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-brand-accent-purple/10 blur-[100px] pointer-events-none" />

      {/* Decorative grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left animate-slide-up">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-accent mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
            Available for full-time, contract, freelance, and collaboration
            opportunities.
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4 leading-tight">
            Hi, I&apos;m <span className="text-gradient">Keonakhon Kawan</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 font-sans mb-6">
            Senior Full-Stack &amp; Backend Engineer
          </h2>

          <p className="text-base sm:text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
            A software developer with{" "}
            <span className="text-white font-semibold">
              6 years of professional experience
            </span>{" "}
            building highly reliable systems, high-performance APIs, robust
            database architectures, and responsive web applications.
          </p>

          {/* Social Links Panel */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="mailto:keonakhon.kawan@outlook.com"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg border border-white/5 hover:border-white/10 text-sm font-medium"
            >
              <Mail size={16} className="text-brand-accent" />
              <span>keonakhon.kawan@outlook.com</span>
            </a>
            <a
              href="tel:+8562077415154"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg border border-white/5 hover:border-white/10 text-sm font-medium"
            >
              <Phone size={16} className="text-brand-accent-emerald" />
              <span>+856-20-7741-5154</span>
            </a>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <button
              onClick={handleScrollToContact}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-accent to-brand-accent-purple hover:opacity-95 text-white px-8 py-4 rounded-xl font-medium shadow-lg shadow-brand-accent/25 hover:shadow-brand-accent/35 transition-all duration-300 group cursor-pointer text-base"
            >
              Get in Touch
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </button>
            <a
              href="#experience"
              className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-medium hover:border-white/20 transition-all duration-300 text-base"
            >
              <FileText size={18} />
              View Experience
            </a>
          </div>
        </div>

        {/* Right Side Portrait Image */}
        <div className="lg:col-span-5 flex justify-center items-center animate-fade-in delay-200">
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[400px] md:h-[400px] group">
            {/* Glowing Aura Rings */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-brand-accent to-brand-accent-purple opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute inset-[-4px] rounded-3xl bg-gradient-to-tr from-brand-accent to-brand-accent-purple opacity-10 blur-sm pointer-events-none" />

            {/* Inner Content Frame */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              <Image
                src="/avatar.jpg"
                alt="Keonakhon Kawan"
                fill
                priority
                sizes="(max-width: 768px) 300px, 400px"
                className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
              />
              {/* Bottom linear shadow gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-darker/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Stats Badge */}
            <div className="absolute bottom-4 left-4 right-4 sm:-right-6 sm:left-auto bg-brand-darker/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl flex items-center gap-4 animate-bounce duration-1000 delay-500 pointer-events-none">
              <div className="w-10 h-10 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent font-bold text-lg font-mono">
                6+
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-mono">
                  Years Experience
                </p>
                <p className="text-sm font-semibold text-white">
                  Full-Stack Engineering
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
