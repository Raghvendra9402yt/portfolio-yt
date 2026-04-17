"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "./project-card";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A modern e-commerce solution with real-time inventory management, seamless checkout experience, and advanced analytics dashboard.",
    tags: ["Next.js", "TypeScript", "Stripe", "Tailwind"],
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    href: "#",
  },
  {
    title: "Design System",
    description:
      "A comprehensive design system with 50+ components, accessibility features, and extensive documentation for scalable applications.",
    tags: ["React", "Storybook", "Figma", "CSS"],
    imageUrl:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=500&fit=crop",
    href: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time analytics dashboard with interactive charts, customizable widgets, and AI-powered insights for data-driven decisions.",
    tags: ["React", "D3.js", "Node.js", "PostgreSQL"],
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    href: "#",
  },
  {
    title: "Mobile Banking App",
    description:
      "A secure mobile banking application with biometric authentication, instant transfers, and expense tracking capabilities.",
    tags: ["React Native", "TypeScript", "Firebase"],
    imageUrl:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop",
    href: "#",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <h2 className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Selected Work
          </h2>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full border border-border hover:border-primary transition-colors"
              aria-label="Previous projects"
            >
              <svg
                className="w-4 h-4 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full border border-border hover:border-primary transition-colors"
              aria-label="Next projects"
            >
              <svg
                className="w-4 h-4 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
