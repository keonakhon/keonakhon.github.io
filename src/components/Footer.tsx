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
    <footer className="bg-canvas-deep border-t border-line py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <p className="text-sm text-copy font-mono">
            &copy; {new Date().getFullYear()} Keonakhon Kawan. All rights reserved.
          </p>
          <p className="text-xs text-muted mt-1 font-mono">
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
              className="w-11 h-11 rounded-lg border border-line text-copy hover:text-ink hover:border-line-strong hover:bg-surface flex items-center justify-center transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/keonakhon"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-lg border border-line text-copy hover:text-ink hover:border-line-strong hover:bg-surface flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:keonakhon.kawan@outlook.com"
              className="w-11 h-11 rounded-lg border border-line text-copy hover:text-ink hover:border-line-strong hover:bg-surface flex items-center justify-center transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <div className="h-4 w-px bg-line hidden sm:block" />

          {/* Scroll to top */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 px-4 min-h-11 rounded-lg border border-line text-copy hover:text-ink hover:border-line-strong hover:bg-surface transition-colors font-medium text-xs font-mono cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>

        </div>

      </div>
    </footer>
  );
}
