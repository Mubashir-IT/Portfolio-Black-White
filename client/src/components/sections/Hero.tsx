import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-scroll";

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 section-padding">
      <div className="container-width">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
              Software Engineer
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8 text-balance">
              Building reliable and scalable web applications.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl text-balance">
              I specialize in full-stack development, system design, and clean architecture. 
              Currently focused on creating high-performance React interfaces and robust Node.js backends.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link to="work" smooth={true} duration={500} offset={-80}>
                <Button size="lg" className="rounded-full px-8 w-full sm:w-auto text-base">
                  View Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="contact" smooth={true} duration={500} offset={-80}>
                <Button variant="outline" size="lg" className="rounded-full px-8 w-full sm:w-auto text-base">
                  Get In Touch
                </Button>
              </Link>
            </div>

            <div className="flex gap-6 items-center text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="mailto:hello@mubashir.dev" className="hover:text-foreground transition-colors" aria-label="Email">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
