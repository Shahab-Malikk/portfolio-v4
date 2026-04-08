"use client";

import Image from "next/image";
import { ArrowRight, User } from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="p-4 sm:p-6 lg:p-10 pt-16 md:pt-6">
      <FadeInWhenVisible>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <User className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">about.md</span>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <div className="rounded-lg overflow-hidden border border-surface-700">
                  <Image src="/images/gallery/softdesknew1.jpeg" alt="Shahab Malik"
                    width={400} height={500} className="w-full h-auto object-cover" />
                </div>
              </div>

              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-1">Shahab <span className="text-accent-400">Malik</span></h2>
                <p className="font-mono text-xs text-text-muted mb-6">{profile.role}</p>

                {profile.bio.slice(0, 2).map((p, i) => (
                  <p key={i} className="text-text-secondary text-sm leading-relaxed mb-3">{p}</p>
                ))}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-surface-700">
                  {profile.stats.map((stat) => (
                    <div key={stat.label} className="bg-surface-800 rounded-md p-3 text-center">
                      <p className="text-xl font-bold text-accent-400 font-mono">{stat.value}</p>
                      <p className="text-[10px] text-text-muted mt-1 uppercase tracking-wider">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <a href="/about"
                  className="inline-flex items-center gap-1.5 mt-6 text-sm text-accent-400 hover:text-accent-500 transition-colors group">
                  Read more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </FadeInWhenVisible>
    </section>
  );
}
