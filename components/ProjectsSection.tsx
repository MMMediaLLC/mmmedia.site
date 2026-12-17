import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "../constants/sections";
import { BrandingSeal, SectionBadge } from "./Section";

interface ProjectsSectionProps {
  isActive: boolean;
  title: string;
  projects?: ProjectItem[];
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ isActive, title, projects = [] }) => {
  return (
    <section
      id="projects"
      className="relative h-[100dvh] w-full snap-child flex flex-col justify-center overflow-hidden bg-[#020202]"
    >
      <div className="relative z-10 px-4 md:px-12 lg:px-20 max-w-6xl w-full mx-auto flex flex-col h-full justify-center py-2 md:py-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full"
        >
          <div className="mb-1 md:mb-3">
            <SectionBadge label="live_platforms" />
          </div>

          <h2 className="text-[8.5vw] xs:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold text-white tracking-tighter mb-3 md:mb-5 leading-[0.85] flex items-baseline whitespace-nowrap overflow-hidden text-ellipsis">
            {title}<BrandingSeal />
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 md:gap-2.5">
            {projects.map((project) => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-2.5 md:p-3.5 border border-white/5 hover:border-primary/40 transition-colors duration-300 bg-white/[0.02] rounded-lg md:rounded-xl flex flex-col overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2.5 mb-1.5 relative z-10">
                  <h3 className="text-[13px] md:text-sm lg:text-base font-bold tracking-tight text-white/90">
                    {project.title}
                  </h3>
                  <ArrowUpRight size={14} className="text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="text-white/40 group-hover:text-white/60 transition-colors text-[10px] md:text-[11px] lg:text-[12px] leading-snug md:leading-relaxed">
                  {project.description}
                </p>
                <span className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-white/25 group-hover:text-primary/70 transition-colors">
                  {project.url.replace('https://', '')}
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
