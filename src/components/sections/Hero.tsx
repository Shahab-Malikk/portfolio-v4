"use client";

import { motion } from "motion/react";
import { Terminal, ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center p-4 sm:p-6 lg:p-10 pt-16 md:pt-6">
      <div className="w-full max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="panel">
            <div className="panel-header">
              <Terminal className="w-4 h-4 text-accent-400" />
              <span className="font-mono text-xs text-text-muted">~/shahab-malik</span>
              <div className="ml-auto flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-surface-600" />
                <div className="w-3 h-3 rounded-full bg-surface-600" />
                <div className="w-3 h-3 rounded-full bg-accent-500" />
              </div>
            </div>

            <div className="p-5 sm:p-8 md:p-12 lg:p-16">
              <p className="font-mono text-sm text-accent-400 mb-4">
                $ whoami
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                <span className="text-text-primary">Shahab</span>
                <br />
                <span className="text-accent-400">Malik</span>
              </h1>

              <div className="font-mono text-sm text-text-secondary space-y-1 mb-8">
                <p><span className="text-text-muted">role:</span> {profile.role}</p>
                <p><span className="text-text-muted">location:</span> {profile.location}</p>
                <p><span className="text-text-muted">education:</span> {profile.education}</p>
                <p><span className="text-text-muted">status:</span> <span className="text-accent-400">available for opportunities</span></p>
              </div>

              <p className="text-text-secondary max-w-lg mb-8 leading-relaxed">
                {profile.tagline}
              </p>

              <div className="flex gap-3">
                <a href="#projects"
                  onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-500 text-surface-950 text-sm font-medium rounded-md hover:bg-accent-400 transition-colors">
                  View Projects <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-surface-600 text-text-secondary text-sm font-medium rounded-md hover:border-accent-500 hover:text-accent-400 transition-colors">
                  About Me
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
