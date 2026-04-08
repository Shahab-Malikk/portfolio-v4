"use client";

import { useState } from "react";
import { MessageCircle, Star, ChevronLeft, ChevronRight } from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const t = testimonials[current];

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="p-4 sm:p-6 lg:p-10 pt-16 md:pt-6">
      <FadeInWhenVisible>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <MessageCircle className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">reviews.md</span>
            <span className="ml-auto font-mono text-xs text-text-muted">
              {current + 1}/{testimonials.length}
            </span>
          </div>

          <div className="p-8 md:p-12">
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-accent-400 text-accent-400" />
              ))}
            </div>

            <blockquote className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8 italic">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-accent-400">{t.name}</p>
                <p className="text-xs text-text-muted">{t.country}</p>
              </div>

              <div className="flex gap-2">
                <button onClick={prev}
                  className="p-2 bg-surface-800 border border-surface-700 rounded-md text-text-muted hover:text-accent-400 hover:border-accent-500/40 transition-colors cursor-pointer">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={next}
                  className="p-2 bg-surface-800 border border-surface-700 rounded-md text-text-muted hover:text-accent-400 hover:border-accent-500/40 transition-colors cursor-pointer">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </FadeInWhenVisible>
    </section>
  );
}
