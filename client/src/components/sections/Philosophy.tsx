import { motion } from "framer-motion";

const principles = [
  {
    title: "Maintainability First",
    content: "Code is read much more often than it is written. I prioritize clear, self-documenting code over clever one-liners. Good architecture should be boring and predictable."
  },
  {
    title: "User-Centric Performance",
    content: "Performance isn't just about lighthouse scores—it's about perceived latency and interaction design. I build applications that feel instant and responsive."
  },
  {
    title: "Robust API Design",
    content: "Interfaces between systems are the hardest to change. I invest time upfront to design type-safe, extensible APIs that can evolve without breaking changes."
  },
  {
    title: "Scalability via Simplicity",
    content: "Complex systems fail in complex ways. I prefer simple, decoupled components that can be scaled horizontally. Keep the state management simple."
  }
];

export function Philosophy() {
  return (
    <section id="philosophy" className="section-padding bg-muted/30">
      <div className="container-width">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12">
          <div className="md:sticky md:top-32 h-fit">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Engineering Philosophy</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Software engineering is a craft that balances technical constraints with human needs. Here is how I approach building systems.
            </p>
          </div>

          <div className="space-y-12">
            {principles.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-l-2 border-border pl-6 md:pl-8 py-2 hover:border-primary transition-colors duration-300"
              >
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
