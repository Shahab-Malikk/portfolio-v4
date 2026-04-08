"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { User, Image as ImageIcon, Briefcase, Code, GraduationCap, Users, ChevronLeft, ChevronRight } from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import { profile } from "@/data/profile";
import { galleryImages } from "@/data/gallery";
import { cn } from "@/lib/utils";

const statIcons = [Briefcase, Code, Users, GraduationCap];
const categories = ["All", ...new Set(galleryImages.map((img) => img.category))];

export default function AboutPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  useEffect(() => { emblaApi?.reInit(); }, [activeCategory, emblaApi]);

  return (
    <div className="p-6 lg:p-10 space-y-6">
      {/* Hero panel */}
      <FadeInWhenVisible>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <User className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">about/README.md</span>
          </div>
          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                  Empowering <span className="text-accent-400">Brands</span> Digitally
                </h1>
                <p className="text-text-secondary leading-relaxed">
                  Creating experiences beyond boundaries through thoughtful design and modern engineering.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border border-surface-700">
                <Image src="/images/about/about1.jpeg" alt="Shahab presenting" width={600} height={400}
                  className="w-full h-auto object-cover" priority />
              </div>
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Bio panel */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <User className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">about/bio.md</span>
          </div>
          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="rounded-lg overflow-hidden border border-surface-700">
                <Image src="/images/gallery/softdesknew1.jpeg" alt="Shahab Malik"
                  width={400} height={500} className="w-full h-auto object-cover" />
              </div>
              <div className="md:col-span-2">
                <h2 className="text-xl font-bold mb-1">Shahab <span className="text-accent-400">Malik</span></h2>
                <p className="font-mono text-xs text-text-muted mb-6">{profile.role}</p>
                {profile.bio.map((p, i) => (
                  <p key={i} className="text-text-secondary text-sm leading-relaxed mb-3">{p}</p>
                ))}
                <p className="font-mono text-xs text-text-muted mt-4">
                  education: {profile.education}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 pt-6 border-t border-surface-700">
                  {profile.stats.map((stat, i) => {
                    const Icon = statIcons[i % statIcons.length];
                    return (
                      <div key={stat.label} className="bg-surface-800 rounded-md p-3 text-center">
                        <Icon className="w-4 h-4 text-accent-400 mx-auto mb-1.5" />
                        <p className="text-lg font-bold text-accent-400 font-mono">{stat.value}</p>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">{stat.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Gallery panel */}
      <FadeInWhenVisible delay={0.2}>
        <div className="max-w-5xl mx-auto panel">
          <div className="panel-header">
            <ImageIcon className="w-4 h-4 text-accent-400" />
            <span className="font-mono text-xs text-text-muted">about/gallery/</span>
          </div>

          <div className="px-6 pt-4 flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer",
                  activeCategory === cat
                    ? "bg-accent-500 text-surface-950"
                    : "bg-surface-800 text-text-muted hover:text-text-secondary border border-surface-700"
                )}>
                {cat}
              </button>
            ))}
          </div>

          <div className="p-6 relative">
            <div className="overflow-hidden rounded-lg" ref={emblaRef}>
              <div className="flex gap-3">
                {filteredImages.map((image) => (
                  <div key={`${image.src}-${activeCategory}`}
                    className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_calc(33.333%-8px)]">
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-surface-700 group">
                      <Image src={image.src} alt={image.alt} fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-surface-950/70 opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="font-mono text-[10px] text-accent-400">{image.category}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={scrollPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-surface-800 border border-surface-700 rounded text-text-muted hover:text-accent-400 cursor-pointer hidden md:block">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={scrollNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-surface-800 border border-surface-700 rounded text-text-muted hover:text-accent-400 cursor-pointer hidden md:block">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </FadeInWhenVisible>
    </div>
  );
}
