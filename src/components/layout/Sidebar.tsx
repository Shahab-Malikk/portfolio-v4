"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Home, User, Code, Briefcase, FolderOpen, MessageCircle, Mail, Menu, X,
} from "lucide-react";
import useActiveSection from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#hero", icon: Home },
  { label: "About", href: "/about", icon: User },
  { label: "Skills", href: "#skills", icon: Code },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: FolderOpen },
  { label: "Reviews", href: "#testimonials", icon: MessageCircle },
  { label: "Contact", href: "#contact", icon: Mail },
];

const sectionIds = ["hero", "skills", "experience", "projects", "testimonials", "contact"];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("/")) { router.push(href); return; }
    if (pathname !== "/") { router.push("/" + href); return; }
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  const isActive = (href: string) => {
    if (href.startsWith("/")) return pathname === href;
    if (pathname !== "/") return false;
    return activeSection === href.replace("#", "");
  };

  return (
    <>
      {/* Mobile toggle - always on top, moves right when sidebar opens */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        className={cn(
          "fixed top-4 z-50 md:hidden p-2 panel text-text-secondary cursor-pointer transition-all duration-300",
          isOpen ? "left-[232px]" : "left-4"
        )}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Skip to content for accessibility */}
      <a href="#hero" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-20 focus:z-50 focus:bg-accent-500 focus:text-surface-950 focus:px-4 focus:py-2 focus:rounded">
        Skip to content
      </a>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-screen bg-surface-900 border-r border-surface-700 z-40 transition-all duration-300 flex flex-col",
          isOpen ? "w-56 translate-x-0" : "-translate-x-full md:translate-x-0 md:w-16 lg:w-56"
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b border-surface-700 flex items-center gap-3">
          <div className="status-dot shrink-0" />
          <span className={cn("font-mono text-sm text-accent-400", isOpen ? "block" : "hidden lg:block")}>
            shahab.dev
          </span>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all cursor-pointer",
                  active
                    ? "bg-accent-500/10 text-accent-400"
                    : "text-text-muted hover:text-text-primary hover:bg-surface-800"
                )}
                title={item.label}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className={cn(isOpen ? "block" : "hidden lg:block")}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom info */}
        <div className={cn("p-4 border-t border-surface-700", isOpen ? "block" : "hidden lg:block")}>
          <p className="text-xs font-mono text-text-muted">v1.0.0</p>
          <p className="text-xs text-text-muted mt-1">Next.js + Tailwind</p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-surface-950/60 z-30 md:hidden" onClick={() => setIsOpen(false)} />
      )}
    </>
  );
}
