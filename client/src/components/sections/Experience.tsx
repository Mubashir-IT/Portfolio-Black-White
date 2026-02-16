import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const experiences = [
  {
    company: "Tech Innovators Inc.",
    role: "Senior Full Stack Developer",
    period: "2022 - Present",
    description: "Leading the development of a high-traffic e-commerce platform. Optimized database queries resulting in a 40% reduction in page load times.",
    achievements: [
      "Architected a microservices-based system using Node.js and PostgreSQL",
      "Mentored a team of 5 junior developers",
      "Implemented CI/CD pipelines reducing deployment time by 50%"
    ]
  },
  {
    company: "Digital Solutions Ltd.",
    role: "Software Engineer",
    period: "2020 - 2022",
    description: "Developed and maintained various client websites and web applications. Focused on creating responsive and accessible user interfaces.",
    achievements: [
      "Delivered 15+ successful projects for international clients",
      "Integrated third-party APIs for payment processing and analytics",
      "Reduced CSS bundle size by 30% through modular styling"
    ]
  },
  {
    company: "Creative Web Agency",
    role: "Junior Developer",
    period: "2018 - 2020",
    description: "Started my career building frontend components and learning the ropes of professional software development.",
    achievements: [
      "Mastered modern JavaScript frameworks including React",
      "Collaborated with designers to implement pixel-perfect UIs",
      "Gained experience in agile development methodologies"
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-background">
      <div className="container-width">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Journey</h2>
          <p className="text-muted-foreground text-lg">My career path and key contributions.</p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-none bg-muted/30">
                <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{exp.role}</CardTitle>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm font-mono">
                    <Calendar className="h-4 w-4" />
                    {exp.period}
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-muted-foreground mb-4 leading-relaxed max-w-3xl">
                    {exp.description}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
