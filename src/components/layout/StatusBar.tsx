"use client";

import useActiveSection from "@/hooks/useActiveSection";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";

const sectionIds = ["hero", "skills", "experience", "projects", "testimonials", "contact"];

export default function StatusBar() {
  const activeSection = useActiveSection(sectionIds);
  const pathname = usePathname();
  const currentSection = pathname === "/about" ? "about" : activeSection || "hero";

  return (
    <footer className="sticky bottom-0 h-7 bg-surface-900 border-t border-surface-700 flex items-center justify-between px-4 text-[11px] font-mono text-text-muted z-30 overflow-hidden">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <span className="status-dot" style={{ width: 6, height: 6 }} />
          <span className="hidden sm:inline">online</span>
        </span>
        <span className="truncate">section: {currentSection}</span>
      </div>
      <div className="hidden sm:flex items-center gap-4">
        <span>{profile.location}</span>
        <span className="hidden md:inline">{profile.email}</span>
      </div>
    </footer>
  );
}
