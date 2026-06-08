"use client";

import React from "react";
import { Award, ExternalLink, Heart } from "lucide-react";

export default function Featured() {
  return (
    <section id="featured" className="py-24 bg-brand-darker/20 relative">
      {/* Background glow effects */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-brand-accent-purple/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] bg-brand-accent/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <div className="text-xs font-mono text-brand-accent uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-brand-accent" />
            Recognition & Publications
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Spotlight
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Description */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-gradient-to-bl from-brand-accent-purple/10 to-transparent blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent-purple/10 border border-brand-accent-purple/20 flex items-center justify-center text-brand-accent-purple">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Viral Tech Article</h3>
                  <p className="text-xs text-slate-400 font-mono">Shared by dev.to Official</p>
                </div>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                In 2023, my technical writing was officially recognized and shared by the global developer platform **DEV.to** on their official social accounts.
              </p>
              
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
                The article generated massive engagement within the global tech community, gaining **over 600 reactions** and initiating deep architectural discussions among developers worldwide.
              </p>

              {/* Stats highlights */}
              <div className="flex items-center gap-6 border-t border-white/5 pt-6">
                <div className="flex items-center gap-2">
                  <Heart size={20} className="text-rose-500 fill-rose-500/10" />
                  <span className="text-white font-bold font-mono text-lg">600+ Reactions</span>
                </div>
                <div className="h-4 w-[1px] bg-white/10" />
                <a
                  href="https://www.facebook.com/thepracticaldev/posts/pfbid0hekhVoJKuA3f6B32jW6UE9kWPh42Smiit9m9dHHGqLQiWcc65no376j2BdApT98Cl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-mono text-brand-accent hover:text-white transition-colors"
                >
                  <span>View original post</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* IFrame Embed Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[500px] rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl p-4 flex justify-center bg-white/5">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-brand-accent/0 to-brand-accent/5 pointer-events-none" />
              
              <div className="w-full flex justify-center overflow-x-auto rounded-2xl bg-white">
                <iframe
                  src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fthepracticaldev%2Fposts%2Fpfbid0hekhVoJKuA3f6B32jW6UE9kWPh42Smiit9m9dHHGqLQiWcc65no376j2BdApT98Cl&show_text=true&width=500"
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
