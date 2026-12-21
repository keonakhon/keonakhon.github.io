"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ["hero", "about", "featured", "projects", "skills", "experience", "education", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "featured", label: "Featured" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.getElementById(id);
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-canvas-deep border-b border-line py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="text-xl font-bold tracking-tight text-ink flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-md bg-accent flex items-center justify-center text-sm text-on-accent font-mono">
            KK
          </span>
          <span className="hidden sm:inline font-sans font-semibold tracking-wide">
            Keonakhon<span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium text-copy">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`hover:text-ink transition-colors py-2 relative ${
                    activeSection === link.id ? "text-ink" : ""
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-line" />

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/keonakhon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-ink transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/keonakhon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-ink transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-copy hover:text-ink transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[65px] bg-canvas-deep z-40 border-t border-line">
          <div className="flex flex-col p-6 h-full justify-between">
            <ul className="flex flex-col gap-6 text-lg font-medium text-copy">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`block py-2 ${
                      activeSection === link.id
                        ? "text-accent font-semibold border-l-2 border-accent pl-3"
                        : "hover:text-ink pl-3 border-l-2 border-transparent"
                    } transition-all duration-200`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="border-t border-line pt-6 pb-20">
              <p className="text-sm text-muted mb-4 font-mono">Connect with me</p>
              <div className="flex items-center gap-6">
                <a
                  href="https://github.com/keonakhon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-copy hover:text-ink transition-colors text-sm"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/keonakhon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-copy hover:text-ink transition-colors text-sm"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
