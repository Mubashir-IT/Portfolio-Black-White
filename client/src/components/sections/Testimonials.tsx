import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Mubashir's approach to system design is exceptional. He doesn't just write code; he builds foundations that last.",
    author: "Sarah Chen",
    role: "Engineering Manager @ TechFlow",
  },
  {
    quote: "One of the most reliable developers I've worked with. His focus on clean architecture saved us months of refactoring.",
    author: "James Wilson",
    role: "Founder @ ScaleUp",
  },
  {
    quote: "He has a rare ability to translate complex product requirements into elegant technical solutions.",
    author: "Elena Rodriguez",
    role: "Product Lead @ InnovateIO",
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30 section-padding">
      <div className="container-width">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight display-font sm:text-4xl mb-4">
            Peer Feedback
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Insights from colleagues and partners I've collaborated with on various engineering challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border bg-background flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-primary/20 mb-6" />
                <p className="text-lg italic leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </div>
              <div>
                <p className="font-bold">{t.author}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
