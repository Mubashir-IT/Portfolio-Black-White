import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden rounded-2xl border bg-muted">
              <img 
                src="/images/about-me.jpg" 
                alt="Mubashir Ali Haasan"
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h2 className="text-3xl font-bold tracking-tight display-font sm:text-4xl">
              About Me
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a passionate Software Engineer based in Pakistan, specializing in building high-performance, 
                scalable web applications that solve real-world problems. My journey in development started with 
                a deep curiosity about how systems work at scale.
              </p>
              <p>
                With a background in full-stack development and system design, I focus on writing clean, 
                maintainable code and creating seamless user experiences. I believe that engineering is not 
                just about solving technical hurdles, but about understanding the human impact of the 
                software we build.
              </p>
              <p>
                When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, 
                and mentoring aspiring developers.
              </p>
            </div>
            <div className="pt-4">
              <Button size="lg" className="gap-2" asChild>
                <a href="/cv.pdf" download>
                  <FileDown className="w-4 h-4" />
                  Download CV
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
