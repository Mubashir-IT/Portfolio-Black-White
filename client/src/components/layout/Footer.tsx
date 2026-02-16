import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/40 bg-muted/20">
      <div className="container-width flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-display font-bold text-lg mb-1">Mubashir Ali Haasan</h3>
          <p className="text-sm text-muted-foreground">Software Engineer • Creative Technologist</p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
            <Github className="h-5 w-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
            <Twitter className="h-5 w-5" />
          </a>
        </div>

        <div className="text-sm text-muted-foreground">
          © {currentYear} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
