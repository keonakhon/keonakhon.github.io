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
      className="relative min-h-screen pt-32 pb-20 flex items-center bg-canvas-deep border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Tagline */}
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-surface border border-line text-xs font-mono text-copy mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-alt" />
            Available for full-time, contract, freelance, and collaboration
            opportunities.
          </p>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-ink mb-4 leading-tight">
            Hi, I&apos;m <span className="text-accent">Keonakhon Kawan</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-copy mb-6">
            Senior Full-Stack &amp; Backend Engineer
          </h2>

          <p className="text-base sm:text-lg text-copy max-w-xl mb-8 leading-relaxed">
            A software developer with{" "}
            <span className="text-ink font-semibold">
              6 years of professional experience
            </span>{" "}
            building highly reliable systems, high-performance APIs, robust
            database architectures, and responsive web applications.
          </p>

          {/* Contact Links */}
          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href="mailto:keonakhon.kawan@outlook.com"
              className="flex items-center gap-2 text-copy hover:text-ink transition-colors px-4 min-h-11 rounded-lg border border-line hover:border-line-strong text-sm font-medium"
            >
              <Mail size={16} className="text-accent" />
              <span>keonakhon.kawan@outlook.com</span>
            </a>
            <a
              href="tel:+8562077415154"
              className="flex items-center gap-2 text-copy hover:text-ink transition-colors px-4 min-h-11 rounded-lg border border-line hover:border-line-strong text-sm font-medium"
            >
              <Phone size={16} className="text-accent" />
              <span>+856-20-7741-5154</span>
            </a>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <button
              onClick={handleScrollToContact}
              className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-on-accent px-7 py-3.5 rounded-lg font-semibold transition-colors cursor-pointer text-base"
            >
              Get in Touch
              <ArrowRight size={18} />
            </button>
            <a
              href="#experience"
              className="flex items-center justify-center gap-2 border border-line-strong text-ink px-7 py-3.5 rounded-lg font-semibold hover:bg-surface transition-colors text-base"
            >
              <FileText size={18} />
              View Experience
            </a>
          </div>
        </div>

        {/* Right Side Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <figure className="w-[280px] sm:w-[340px] md:w-[360px]">
            <div className="relative aspect-square rounded-full overflow-hidden ring-4 ring-accent/70 ring-offset-8 ring-offset-canvas-deep bg-surface">
              <Image
                src="/avatar.jpg"
                alt="Keonakhon Kawan"
                fill
                priority
                sizes="(max-width: 768px) 280px, 360px"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <figcaption className="mt-8 flex items-center justify-center gap-3 text-sm">
              <span className="text-copy">Vientiane Capital, Lao PDR</span>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <span className="font-mono text-accent">6+ yrs experience</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
