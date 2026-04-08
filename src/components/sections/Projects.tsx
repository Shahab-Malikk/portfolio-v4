"use client";

import { FolderOpen, ExternalLink, GitFork } from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="p-4 sm:p-6 lg:p-10 pt-16 md:pt-6">
      <FadeInWhenVisible>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <FolderOpen className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">~/projects</span>
          </div>

          <div className="p-6 grid md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <div key={project.slug}
                className="bg-surface-800 border border-surface-700 rounded-lg p-5 hover:border-accent-500/40 transition-colors group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    {project.featured && (
                      <span className="text-[9px] font-mono uppercase tracking-widest text-accent-400 bg-accent-500/10 px-1.5 py-0.5 rounded mb-1 inline-block">
                        featured
                      </span>
                    )}
                    <h3 className="font-bold text-sm group-hover:text-accent-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex gap-1.5">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                        className="p-1 text-text-muted hover:text-accent-400 transition-colors">
                        <GitFork className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                        className="p-1 text-text-muted hover:text-accent-400 transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-[10px] font-mono text-text-muted">{tech}</span>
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
