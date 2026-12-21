"use client";

import React from "react";
import { Award, ExternalLink, Heart } from "lucide-react";

export default function Featured() {
  return (
    <section id="featured" className="py-24 bg-canvas-deep border-y border-line">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
            Recognition &amp; Publications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Featured Spotlight
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Text Description */}
          <div className="lg:col-span-6">
            <div className="bg-surface p-8 sm:p-10 rounded-xl border border-line">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-canvas border border-line flex items-center justify-center text-accent">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink">Viral Tech Article</h3>
                  <p className="text-xs text-muted font-mono">Shared by dev.to Official</p>
                </div>
              </div>

              <p className="text-copy text-base sm:text-lg leading-relaxed mb-6">
                In 2023, my technical writing was officially recognized and shared by the global developer platform <strong className="text-ink">DEV.to</strong> on their official social accounts.
              </p>

              <p className="text-copy text-sm sm:text-base leading-relaxed mb-8">
                The article generated massive engagement within the global tech community, gaining <strong className="text-ink">over 600 reactions</strong> and initiating deep architectural discussions among developers worldwide.
              </p>

              {/* Stats highlights */}
              <div className="flex flex-wrap items-center gap-6 border-t border-line pt-6">
                <div className="flex items-center gap-2">
                  <Heart size={20} className="text-highlight" />
                  <span className="text-ink font-bold font-mono text-lg">600+ Reactions</span>
                </div>
                <div className="h-4 w-px bg-line" />
                <a
                  href="https://www.facebook.com/thepracticaldev/posts/pfbid0hekhVoJKuA3f6B32jW6UE9kWPh42Smiit9m9dHHGqLQiWcc65no376j2BdApT98Cl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 min-h-11 text-xs font-mono text-accent hover:text-accent-hover transition-colors"
                >
                  <span>View original post</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* IFrame Embed Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[500px] rounded-xl border border-line bg-surface p-4 flex justify-center">
              <div className="w-full flex justify-center overflow-x-auto rounded-lg bg-white">
                <iframe
                  src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fthepracticaldev%2Fposts%2Fpfbid0hekhVoJKuA3f6B32jW6UE9kWPh42Smiit9m9dHHGqLQiWcc65no376j2BdApT98Cl&show_text=true&width=500"
                  title="DEV.to Facebook post featuring the article"
                  width="100%"
                  height="513"
                  style={{ border: "none", overflow: "hidden", minWidth: "320px", maxWidth: "500px" }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                ></iframe>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
