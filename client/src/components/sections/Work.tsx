import { motion } from "framer-motion";
import { ArrowUpRight, Code, Database, Layout } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "E-Commerce Analytics Dashboard",
    description: "A comprehensive analytics platform processing real-time sales data.",
    role: "Lead Frontend Engineer",
    stack: ["React", "TypeScript", "D3.js", "Node.js"],
    challenge: "Handling 50k+ real-time events per second without UI lag.",
    solution: "Implemented WebWorkers for data processing and virtualized lists for rendering.",
    link: "#",
    icon: <Layout className="h-6 w-6" />,
  },
  {
    title: "Distributed Task Scheduler",
    description: "High-availability job queue system for microservices orchestration.",
    role: "Backend Engineer",
    stack: ["Go", "Redis", "PostgreSQL", "Docker"],
    challenge: "Ensuring exactly-once delivery semantics during network partitions.",
    solution: "Designed a two-phase commit protocol with Redis streams for reliability.",
    link: "#",
    icon: <Database className="h-6 w-6" />,
  },
  {
    title: "Collaborative Code Editor",
    description: "Real-time collaborative IDE in the browser using CRDTs.",
    role: "Full Stack Engineer",
    stack: ["Rust (Wasm)", "WebSocket", "React", "Yjs"],
    challenge: "Conflict resolution in a high-latency distributed environment.",
    solution: "Utilized Conflict-free Replicated Data Types (CRDTs) for state merging.",
    link: "#",
    icon: <Code className="h-6 w-6" />,
  }
];

export function Work() {
  return (
    <section id="work" className="section-padding bg-secondary/30">
      <div className="container-width">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Selected Work</h2>
          <p className="text-muted-foreground text-lg">Case studies and technical deep dives.</p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-border/50 hover:border-border transition-all duration-300 group">
                <CardHeader className="md:flex-row justify-between items-start gap-4 pb-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/5 text-primary">
                        {project.icon}
                      </div>
                      <CardTitle className="text-xl md:text-2xl group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                    </div>
                    <p className="text-sm font-mono text-muted-foreground">{project.role}</p>
                  </div>
                  <a href={project.link} className="inline-flex items-center gap-1 text-sm font-medium hover:underline">
                    View Case Study <ArrowUpRight className="h-4 w-4" />
                  </a>
                </CardHeader>
                <CardContent className="grid md:grid-cols-[2fr_1fr] gap-8 pt-4">
                  <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-1 text-sm">The Challenge</h4>
                        <p className="text-sm text-muted-foreground">{project.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1 text-sm">The Solution</h4>
                        <p className="text-sm text-muted-foreground">{project.solution}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap content-start gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="rounded-md font-normal">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
