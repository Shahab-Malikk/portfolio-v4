"use client";

import { useState } from "react";
import { Code } from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import TechIcon from "@/components/ui/TechIcon";
import { skills, skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>(skillCategories[0].key);

  const filteredSkills = skills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="p-4 sm:p-6 lg:p-10 pt-16 md:pt-6">
      <FadeInWhenVisible>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <Code className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">skills.json</span>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-surface-700 px-4 overflow-x-auto">
            {skillCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={cn(
                  "px-4 py-3 text-xs font-mono whitespace-nowrap transition-colors cursor-pointer",
                  activeTab === cat.key
                    ? "tab-active text-accent-400"
                    : "text-text-muted hover:text-text-secondary"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Skill grid */}
          <div className="p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-surface-800 border border-surface-700 rounded-md p-4 flex flex-col items-center gap-2 hover:border-accent-500/40 transition-colors group"
                >
                  <div className="text-text-muted group-hover:text-accent-400 transition-colors">
                    <TechIcon name={skill.icon} className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono text-text-secondary">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeInWhenVisible>
    </section>
  );
}
