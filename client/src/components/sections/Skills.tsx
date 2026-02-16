import { motion } from "framer-motion";
import { Code2, Cpu, Globe, Layout, MessageSquare, Settings } from "lucide-react";

const skills = [
  {
    category: "Frontend Systems",
    icon: Layout,
    items: [
      { name: "React / Next.js", note: "Expert in hooks, patterns & performance" },
      { name: "TypeScript", note: "Type-safe architecture & scalable code" },
      { name: "Tailwind CSS", note: "Modern, responsive & accessible design" },
      { name: "Framer Motion", note: "Polished, meaningful animations" },
    ]
  },
  {
    category: "Backend Services",
    icon: Cpu,
    items: [
      { name: "Node.js / Express", note: "High-concurrency API development" },
      { name: "Python / FastAPI", note: "Data processing & automated tasks" },
      { name: "RESTful APIs", note: "Documentation-first design (OpenAPI)" },
      { name: "Auth Systems", note: "Secure JWT & OAuth implementation" },
    ]
  },
  {
    category: "Databases",
    icon: Settings,
    items: [
      { name: "PostgreSQL", note: "Relational modeling & query optimization" },
      { name: "MongoDB", note: "Flexible, document-based architecture" },
      { name: "Redis", note: "In-memory caching & session management" },
      { name: "Drizzle / Prisma", note: "Type-safe ORM integration" },
    ]
  },
  {
    category: "Real-Time & Infrastructure",
    icon: Globe,
    items: [
      { name: "WebSockets", note: "Bidirectional real-time communication" },
      { name: "Docker", note: "Containerization & deployment workflows" },
      { name: "AWS / Vercel", note: "Cloud infrastructure management" },
      { name: "CI/CD", note: "Automated testing & deployment" },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 section-padding">
      <div className="container-width">
        <div className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight display-font sm:text-4xl mb-4">
            Technical Arsenal
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A curated selection of technologies I've mastered to build resilient software products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border bg-card/50 hover:bg-card transition-colors group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <skill.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{skill.category}</h3>
              </div>
              <ul className="space-y-4">
                {skill.items.map((item) => (
                  <li key={item.name} className="flex flex-col">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.note}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
