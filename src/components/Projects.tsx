"use client";

import React from "react";
import { Box, ExternalLink } from "lucide-react";

export default function Projects() {
  const projectUrl = "https://vientiane.funwarn.com/";

  return (
    <section id="projects" className="py-24 border-b border-line">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
            Side Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Projects
          </h2>
        </div>

        <article className="bg-surface rounded-xl border border-line overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Project info */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-line">
            <div>
              <div className="w-12 h-12 rounded-lg bg-canvas border border-line flex items-center justify-center text-accent mb-4">
                <Box size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink">Mini Vientiane 3D</h3>
                <p className="text-copy mt-2 leading-relaxed">
                  A 3D model of central Vientiane around Patuxai, built with Next.js and Three.js from OpenStreetMap data.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {["Next.js", "Three.js", "OpenStreetMap"].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded bg-canvas border border-line text-copy text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 self-start border border-line-strong text-ink px-5 min-h-11 rounded-lg font-semibold hover:bg-surface-raised transition-colors text-sm whitespace-nowrap"
            >
              Open full screen
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Live embed */}
          <div className="lg:col-span-8 relative aspect-[4/3] sm:aspect-video bg-canvas">
            <iframe
              src={projectUrl}
              title="Mini Vientiane 3D — interactive 3D model of central Vientiane"
              loading="lazy"
              allow="fullscreen"
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        </article>

      </div>
    </section>
  );
}
