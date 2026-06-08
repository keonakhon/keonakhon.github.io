import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Featured from "@/components/Featured";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-brand-dark overflow-x-hidden selection:bg-brand-accent/20 selection:text-white">
      {/* Decorative global ambient glow elements */}
      <div className="absolute top-[5%] left-[-15%] w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-15%] w-[600px] h-[600px] rounded-full bg-brand-accent-purple/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-accent-emerald/5 blur-[120px] pointer-events-none" />

      {/* Main Layout Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex flex-col w-full relative z-10">
        <Hero />
        <About />
        <Featured />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
