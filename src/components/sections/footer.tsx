import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Debasish Behera. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/debasish90-d", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
            { icon: Mail, href: "mailto:debasishbehera488@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
               className="grid place-items-center w-9 h-9 rounded-lg glass hover:text-brand-purple hover:scale-110 transition-all">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
        <p className="text-sm text-muted-foreground inline-flex items-center gap-1.5">
          Built with <Heart className="w-3.5 h-3.5 text-brand-purple fill-brand-purple" /> by Debasish
        </p>
      </div>
    </footer>
  );
}
