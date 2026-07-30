import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Server, Bot, Plug, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Smartphone,
    title: "Mobile Development",
    skills: ["Flutter", "Dart"],
  },
  {
    icon: Server,
    title: "Backend Development",
    skills: ["PHP", "Laravel", "Node.js", "MySQL"],
  },
  {
    icon: Bot,
    title: "AI & Automation",
    skills: ["n8n", "Ollama", "Agentic AI", "RAG Systems", "Vector Databases", "Supabase"],
  },
  {
    icon: Plug,
    title: "APIs & Integration",
    skills: ["REST APIs", "API Development", "API Integration", "Google Cloud APIs"],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Firebase", "Postman"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">02. Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            My <span className="gradient-text">Technical</span> Arsenal
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl glass hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <cat.icon size={20} />
                </div>
                <h3 className="font-semibold">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-lg bg-secondary text-muted-foreground font-mono hover:text-primary hover:bg-primary/10 transition-colors cursor-default"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
