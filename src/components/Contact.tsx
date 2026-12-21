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
    <section id="contact" className="py-24 bg-canvas-deep border-t border-line">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
            Get in Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Contact Me
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="bg-surface p-8 sm:p-10 rounded-xl border border-line h-full flex flex-col justify-center">
              
              <h3 className="text-xl font-bold text-ink mb-6">
                Let&apos;s build something great together.
              </h3>
              
              <p className="text-copy mb-10 leading-relaxed">
                Whether you have a contract project, an opening for a remote role, or just want to chat about backend systems, feel free to drop me a message. I typically respond within 24 hours.
              </p>

              {/* Direct Info */}
              <div className="space-y-6 mb-10">
                <a
                  href="mailto:keonakhon.kawan@outlook.com"
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-canvas flex items-center justify-center border border-line text-accent group-hover:border-line-strong transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider mb-0.5">Email Address</p>
                    <p className="text-base font-medium text-ink group-hover:underline">keonakhon.kawan@outlook.com</p>
                  </div>
                </a>

                <a
                  href="tel:+8562077415154"
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-canvas flex items-center justify-center border border-line text-accent group-hover:border-line-strong transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider mb-0.5">Phone Number</p>
                    <p className="text-base font-medium text-ink group-hover:underline">+856-20-7741-5154</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-canvas flex items-center justify-center border border-line text-accent">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider mb-0.5">Location</p>
                    <p className="text-base font-medium text-ink">Vientiane Capital, Lao PDR</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-surface p-8 sm:p-10 rounded-xl border border-line">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Status Messages */}
                {status === "success" && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-accent-alt/10 border border-accent-alt/30 text-accent-alt text-sm">
                    <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Message sent successfully!</p>
                      <p className="text-copy mt-0.5">Thank you for reaching out. I will get back to you shortly.</p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-highlight/10 border border-highlight/40 text-highlight text-sm">
                    <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Missing required fields</p>
                      <p className="text-copy mt-0.5">Please fill out your Name, Email, and Message before submitting.</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="relative">
                    <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-canvas border border-line focus:border-accent focus:ring-1 focus:ring-accent/40 rounded-lg px-4 py-3 text-ink placeholder-muted/70 transition-colors outline-none text-sm"
                    />
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                      Your Email <span className="text-accent">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-canvas border border-line focus:border-accent focus:ring-1 focus:ring-accent/40 rounded-lg px-4 py-3 text-ink placeholder-muted/70 transition-colors outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="relative">
                  <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full bg-canvas border border-line focus:border-accent focus:ring-1 focus:ring-accent/40 rounded-lg px-4 py-3 text-ink placeholder-muted/70 transition-colors outline-none text-sm"
                  />
                </div>

                {/* Message field */}
                <div className="relative">
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Your Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, team, or opportunity..."
                    className="w-full bg-canvas border border-line focus:border-accent focus:ring-1 focus:ring-accent/40 rounded-lg px-4 py-3 text-ink placeholder-muted/70 transition-colors outline-none resize-none text-sm"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-60 text-on-accent w-full py-4 rounded-lg font-semibold transition-colors cursor-pointer text-base"
                >
                  {status === "submitting" ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-on-accent/30 border-t-on-accent animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} />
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
