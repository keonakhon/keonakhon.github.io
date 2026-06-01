"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setFormState({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-brand-accent/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-brand-accent-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <div className="text-xs font-mono text-brand-accent uppercase tracking-widest mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-brand-accent" />
            Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Contact Me
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-xl relative overflow-hidden h-full flex flex-col justify-center">
              
              <h3 className="text-xl font-bold text-white mb-6">
                Let&apos;s build something great together.
              </h3>
              
              <p className="text-slate-400 mb-10 leading-relaxed">
                Whether you have a contract project, an opening for a remote role, or just want to chat about backend systems, feel free to drop me a message. I typically respond within 24 hours.
              </p>

              {/* Direct Info */}
              <div className="space-y-6 mb-10">
                <a
                  href="mailto:keonakhon.kawan@outlook.com"
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-brand-accent/20 group-hover:bg-brand-accent/10 text-slate-400 group-hover:text-brand-accent transition-all duration-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-0.5">Email Address</p>
                    <p className="text-base font-medium text-white group-hover:underline">keonakhon.kawan@outlook.com</p>
                  </div>
                </a>

                <a
                  href="tel:+8562077415154"
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-brand-accent-purple/20 group-hover:bg-brand-accent-purple/10 text-slate-400 group-hover:text-brand-accent-purple transition-all duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-0.5">Phone Number</p>
                    <p className="text-base font-medium text-white group-hover:underline">+856-20-7741-5154</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 text-slate-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-0.5">Location</p>
                    <p className="text-base font-medium text-white">Vientiane Capital, Lao PDR</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-xl relative overflow-hidden">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Status Messages */}
                {status === "success" && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm animate-fade-in">
                    <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Message sent successfully!</p>
                      <p className="text-emerald-400/80 mt-0.5">Thank you for reaching out. I will get back to you shortly.</p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
                    <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Missing required fields</p>
                      <p className="text-red-400/80 mt-0.5">Please fill out your Name, Email, and Message before submitting.</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="relative">
                    <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Your Name <span className="text-brand-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 transition-all duration-300 outline-none text-sm"
                    />
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Your Email <span className="text-brand-accent">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 transition-all duration-300 outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="relative">
                  <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full bg-white/5 border border-white/10 focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 transition-all duration-300 outline-none text-sm"
                  />
                </div>

                {/* Message field */}
                <div className="relative">
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Your Message <span className="text-brand-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, team, or opportunity..."
                    className="w-full bg-white/5 border border-white/10 focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 transition-all duration-300 outline-none resize-none text-sm"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-accent to-brand-accent-purple hover:opacity-95 disabled:opacity-60 text-white w-full py-4 rounded-xl font-medium shadow-lg shadow-brand-accent/15 hover:shadow-brand-accent/25 transition-all duration-300 group cursor-pointer text-base"
                >
                  {status === "submitting" ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
