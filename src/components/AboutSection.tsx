import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Smartphone, Zap, Bot } from "lucide-react";

const stats = [
  { label: "Projects Delivered", value: "20+" },
  { label: "Technologies", value: "15+" },
  { label: "Domains", value: "6+" },
];

const highlights = [
  { icon: Smartphone, title: "Mobile & Full Stack", desc: "Flutter apps and Laravel-powered web platforms" },
  { icon: Bot, title: "Agentic AI & Automation", desc: "n8n workflows, RAG systems, and Ollama local models" },
  { icon: Code2, title: "API Engineering", desc: "REST API design, development and integrations" },
  { icon: Zap, title: "Production Mindset", desc: "Scalable, secure, and performance-focused delivery" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">01. About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Software Developer engineering <span className="gradient-text">intelligent</span> digital products
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 text-muted-foreground leading-relaxed"
          >
            <p>
              I'm a Software Developer with hands-on expertise across{" "}
              <span className="text-foreground font-medium">Mobile App Development</span>,{" "}
              <span className="text-foreground font-medium">Full Stack Web Development</span>, and{" "}
              <span className="text-foreground font-medium">Agentic AI Systems</span>. I design and ship
              production-grade solutions using Flutter & Dart on mobile, and Laravel & PHP on the web —
              backed by robust MySQL and Supabase data layers.
            </p>
            <p>
              My focus over the last year has been on{" "}
              <span className="text-foreground font-medium">Workflow Automation</span>,{" "}
              <span className="text-foreground font-medium">API Development & Integration</span>,{" "}
              <span className="text-foreground font-medium">AI Chatbots</span>, and{" "}
              <span className="text-foreground font-medium">RAG Systems</span> — building agentic pipelines
              with n8n and Ollama-hosted local models. I've contributed to national-scale{" "}
              <span className="text-foreground font-medium">TVET and Government Platforms</span>, delivering
              secure, high-availability systems used across the country.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-4 rounded-xl glass hover:border-primary/30 transition-colors"
              >
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
