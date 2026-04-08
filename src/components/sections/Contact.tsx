"use client";

import { useState } from "react";
import { Mail, Send, MapPin, Globe, Link2, PenLine } from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import { profile } from "@/data/profile";

const socialIcons: Record<string, React.ElementType> = {
  github: Globe, linkedin: Link2, pencil: PenLine, mail: Mail,
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`mailto:${profile.email}?subject=Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0AFrom: ${formData.name} (${formData.email})`, "_blank");
  };

  return (
    <section id="contact" className="p-6 lg:p-10 pb-12">
      <FadeInWhenVisible>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6">
          {/* Form panel */}
          <div className="panel">
            <div className="panel-header">
              <Send className="w-4 h-4 text-accent-400" />
              <span className="font-mono text-xs text-text-muted">send_message.sh</span>
            </div>
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: "name", label: "name", type: "text", placeholder: "Your name" },
                  { id: "email", label: "email", type: "email", placeholder: "your@email.com" },
                ].map((field) => (
                  <div key={field.id}>
                    <label className="block font-mono text-xs text-text-muted mb-1.5">{field.label}:</label>
                    <input type={field.type} required
                      value={formData[field.id as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-md text-sm text-text-primary font-mono focus:outline-none focus:border-accent-500 transition-colors placeholder:text-text-muted"
                      placeholder={field.placeholder} />
                  </div>
                ))}
                <div>
                  <label className="block font-mono text-xs text-text-muted mb-1.5">message:</label>
                  <textarea required rows={4} value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-md text-sm text-text-primary font-mono focus:outline-none focus:border-accent-500 transition-colors resize-none placeholder:text-text-muted"
                    placeholder="Your message..." />
                </div>
                <button type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-500 text-surface-950 text-sm font-medium rounded-md hover:bg-accent-400 transition-colors cursor-pointer">
                  <Send className="w-3.5 h-3.5" /> Execute
                </button>
              </form>
            </div>
          </div>

          {/* Info panel */}
          <div className="panel">
            <div className="panel-header">
              <Mail className="w-4 h-4 text-accent-400" />
              <span className="font-mono text-xs text-text-muted">contact_info.json</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-6">
              <div>
                <p className="text-xs text-text-muted mb-1">// email</p>
                <a href={`mailto:${profile.email}`} className="text-accent-400 hover:underline">{profile.email}</a>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">// location</p>
                <p className="text-text-secondary flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {profile.location}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-3">// socials</p>
                <div className="flex gap-2">
                  {profile.socialLinks.map((link) => {
                    const Icon = socialIcons[link.icon] || Mail;
                    return (
                      <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer"
                        className="p-2.5 bg-surface-800 border border-surface-700 rounded-md text-text-muted hover:text-accent-400 hover:border-accent-500/40 transition-colors">
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeInWhenVisible>
    </section>
  );
}
