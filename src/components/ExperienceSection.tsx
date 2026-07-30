import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Developer — Agentic AI",
    company: "NAVTTC Headquarters (NSIS)",
    period: "2025 — Present",
    description:
      "Leading development of government digital platforms with a focus on Agentic AI and automation. Building n8n workflows, integrating Ollama-hosted local AI models, and developing Laravel & PHP web systems alongside Flutter mobile apps. Designing RAG systems, REST APIs, and end-to-end integrations for national-scale platforms.",
    highlights: ["n8n Automation", "Ollama AI Models", "Laravel & PHP", "Flutter", "API Development", "RAG Systems", "Government Platforms"],
  },
  {
    role: "Software Developer",
    company: "Estrats Private Ltd",
    period: "6 Months · 2024 — 2025",
    description:
      "Delivered full-stack solutions spanning Flutter application development and Laravel-based web applications. Built REST APIs, managed MySQL databases, integrated third-party systems, and developed admin dashboards for internal operations.",
    highlights: ["Flutter Apps", "Laravel Web Apps", "REST APIs", "MySQL", "System Integration", "Dashboards"],
  },
  {
    role: "Flutter — Software Engineer",
    company: "Robotics World",
    period: "2023 — 2025",
    description:
      "Engineered cross-platform mobile applications powering robotics and automation workflows. Collaborated with multidisciplinary teams to deliver innovative tech solutions with clean, maintainable codebases.",
    highlights: ["Robotics & Automation", "Cross-functional Teams", "Scalable Mobile Apps"],
  },
  {
    role: "Software Developer",
    company: "Freelance",
    period: "2023 — Present",
    description:
      "Delivering end-to-end solutions for international clients across mobile, web, AI, and automation. Building Flutter apps, Laravel full-stack web applications, REST APIs, API integrations, n8n automation workflows, agentic AI systems, and complete database designs.",
    highlights: ["Flutter", "Laravel", "Full Stack Web", "API Development", "API Integration", "n8n Automation", "Agentic AI", "Database Design"],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">04. Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Where I've <span className="gradient-text">Worked</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative flex items-start mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background -translate-x-1.5 mt-6 z-10" />

              <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <div className="p-6 rounded-xl glass hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase size={16} className="text-primary" />
                    <span className="text-xs font-mono text-primary">{exp.period}</span>
                  </div>
                  <h3 className="text-lg font-bold">{exp.role}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{exp.company}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-xs px-2 py-1 rounded bg-primary/10 text-primary font-mono"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
