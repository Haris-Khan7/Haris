import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Smartphone } from "lucide-react";

const projects = [
  {
    title: "TVET Knowledge Integrated Platform (TKIP)",
    description:
      "A full-stack knowledge platform for the TVET ecosystem featuring knowledge management, assessments, MCQs, assignments, and AI-driven automation workflows.",
    tech: ["Laravel", "PHP", "n8n", "Node.js", "MySQL"],
    color: "from-primary to-cyan-400",
  },
  {
    title: "National Verification Portal (NVP)",
    description:
      "A national-scale verification portal handling candidate management and end-to-end certification workflows with secure verification pipelines.",
    tech: ["Laravel", "PHP", "MySQL"],
    color: "from-violet-500 to-primary",
  },
  {
    title: "Takamol Web Application",
    description:
      "A full-stack assessment management system supporting test centers, candidate verification, and centralized examination workflows.",
    tech: ["Laravel", "PHP", "HTML", "CSS", "MySQL"],
    color: "from-primary to-emerald-400",
  },
  {
    title: "AI RAG Agent",
    description:
      "An agentic Retrieval-Augmented Generation system with document chunking, semantic search, and AI-generated contextual responses over private knowledge bases.",
    tech: ["n8n", "Ollama", "Supabase Vector DB"],
    color: "from-amber-400 to-primary",
  },
  {
    title: "WhatsApp AI Chatbot",
    description:
      "An automated WhatsApp chatbot for business conversations, powered by agentic AI workflows and integrated with Google Cloud APIs for seamless communication.",
    tech: ["n8n", "Google Cloud APIs", "Agentic AI"],
    color: "from-primary to-violet-500",
  },
  {
    title: "AR Learning Application",
    description:
      "An immersive Augmented Reality learning app delivering interactive educational experiences with 3D content, gamification, and hands-on interactivity.",
    tech: ["Flutter", "Dart", "Unity"],
    color: "from-rose-400 to-primary",
  },
  {
    title: "Qualification Development System (QDS)",
    description:
      "A qualification development and management platform for structuring, authoring, and governing national qualifications across the TVET sector.",
    tech: ["Laravel", "PHP", "MySQL"],
    color: "from-cyan-400 to-violet-500",
  },
  {
    title: "NAVTTC Registration App",
    description:
      "A nationwide mobile registration application streamlining enrollment into NAVTTC vocational training programs with a smooth, high-performance UX.",
    tech: ["Flutter", "Dart", "Firebase", "REST API"],
    color: "from-primary to-cyan-400",
  },
  {
    title: "NAVTTC Monitoring & Evaluation App",
    description:
      "A real-time monitoring and evaluation platform enabling performance analytics, field tracking, and reporting across national training programs.",
    tech: ["Flutter", "Dart", "Firebase", "REST API"],
    color: "from-violet-500 to-primary",
  },
  {
    title: "Organization Attendance System",
    description:
      "An organization-grade attendance management system with real-time tracking, geolocation validation, reporting, and admin dashboards.",
    tech: ["Flutter", "Dart", "Firebase", "Geolocation"],
    color: "from-primary to-emerald-400",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">03. Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Featured <span className="gradient-text">Work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-xl glass overflow-hidden hover:border-primary/30 transition-all duration-300"
            >
              {/* Gradient header */}
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Smartphone size={20} className="text-primary" />
                  <div className="flex gap-2">
                    <a
                      href="https://github.com/Haris-Khan7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <span className="text-muted-foreground">
                      <ExternalLink size={18} />
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
