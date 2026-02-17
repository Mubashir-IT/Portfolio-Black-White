import { motion } from "framer-motion";
import { Search, PenTool, Hammer, CheckCircle, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    description: "Understanding the core problem and user needs through research and analysis."
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Architecting the system, defining data models, and prototyping the interface."
  },
  {
    icon: Hammer,
    title: "Build",
    description: "Writing clean, tested, and documented code using modern best practices."
  },
  {
    icon: CheckCircle,
    title: "Test",
    description: "Rigorous automated testing and manual QA to ensure reliability."
  },
  {
    icon: RefreshCw,
    title: "Iterate",
    description: "Monitoring production metrics and gathering feedback for continuous improvement."
  }
];

export function Process() {
  return (
    <section id="process" className="section-padding bg-background">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Development Process</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A systematic approach to delivering high-quality software.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-border -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center bg-background md:bg-transparent p-6 md:p-0 rounded-2xl border md:border-none shadow-sm md:shadow-none"
              >
                <div className="w-24 h-24 bg-background rounded-full border-2 border-border flex items-center justify-center mb-6 shadow-sm">
                  <step.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
