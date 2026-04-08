"use client";

import { Briefcase } from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="p-4 sm:p-6 lg:p-10 pt-16 md:pt-6">
      <FadeInWhenVisible>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <Briefcase className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">experience.log</span>
          </div>

          <div className="divide-y divide-surface-700">
            {experiences.map((exp) => (
              <div key={exp.company} className="p-6 hover:bg-surface-800/50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-text-primary">{exp.company}</h3>
                    <p className="text-sm text-accent-400">{exp.role}</p>
                  </div>
                  <span className="font-mono text-xs text-text-muted bg-surface-800 px-2 py-1 rounded self-start">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed mb-3">{exp.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-500/10 text-accent-400 border border-accent-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInWhenVisible>
    </section>
  );
}
