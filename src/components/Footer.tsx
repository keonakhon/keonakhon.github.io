"use client";

import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-brand-darker border-t border-white/5 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Side Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <p className="text-sm text-slate-400 font-mono">
            &copy; {new Date().getFullYear()} Keonakhon Kawan. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 mt-1 font-mono">
            Handcrafted with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        {/* Right Side Socials & Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/keonakhon"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10 flex items-center justify-center transition-all duration-200"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/keonakhon"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10 flex items-center justify-center transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:keonakhon.kawan@outlook.com"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10 flex items-center justify-center transition-all duration-200"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

          {/* Scroll to top */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 hover:border-brand-accent/25 transition-all duration-300 font-medium text-xs font-mono group cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform duration-200" />
          </button>

        </div>

      </div>
    </footer>
  );
}
