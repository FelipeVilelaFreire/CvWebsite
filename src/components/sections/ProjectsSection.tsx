"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/lib/LanguageContext";
import { hobbymap, portfolioProjects, type PortfolioProject } from "@/data/projects";

const ACCENT_STYLES = {
  hobbymap: {
    banner: "from-violet-500/[0.16] via-cyan-500/[0.10] to-blue-600/[0.10] dark:from-violet-500/[0.30] dark:via-cyan-500/[0.16] dark:to-blue-900/[0.30]",
    title: "text-violet-700 dark:text-violet-300",
    border: "dark:border-violet-400/[0.28]",
    link: "text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300",
  },
  royalprime: {
    banner: "from-amber-400/[0.20] via-yellow-500/[0.10] to-zinc-950/[0.14] dark:from-amber-400/[0.25] dark:via-yellow-500/[0.14] dark:to-black/[0.42]",
    title: "text-amber-700 dark:text-amber-300",
    border: "dark:border-amber-400/[0.28]",
    link: "text-amber-700 hover:text-amber-800 dark:text-amber-300 dark:hover:text-amber-200",
  },
  synrax: {
    banner: "from-yellow-500/[0.18] via-amber-500/[0.10] to-stone-900/[0.12] dark:from-yellow-400/[0.27] dark:via-amber-500/[0.14] dark:to-stone-950/[0.34]",
    title: "text-yellow-700 dark:text-yellow-300",
    border: "dark:border-yellow-400/[0.26]",
    link: "text-yellow-700 hover:text-yellow-800 dark:text-yellow-300 dark:hover:text-yellow-200",
  },
  sonho: {
    banner: "from-[#C8B091]/[0.42] via-[#A88B65]/[0.18] to-[#2B2118]/[0.10] dark:from-[#C8B091]/[0.28] dark:via-[#A88B65]/[0.20] dark:to-[#2B2118]/[0.42]",
    title: "text-[#7A6B5C] dark:text-[#E4D5C1]",
    border: "dark:border-[#C8B091]/[0.30]",
    link: "text-[#7A6B5C] hover:text-[#5F5145] dark:text-[#E4D5C1] dark:hover:text-[#F4E9D4]",
  },
} as const;

function Tag({ children }: { children: string }) {
  return <span className="px-2.5 py-1 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-600 dark:bg-white/[0.06] dark:border-white/[0.15] dark:text-zinc-200 text-xs transition-colors duration-300">{children}</span>;
}

function SmallTag({ children }: { children: string }) {
  return <span className="px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-500 dark:bg-white/[0.05] dark:border-white/[0.13] dark:text-zinc-400 text-[10px] transition-colors duration-300">{children}</span>;
}

/** Janela de navegador com o print da página ao vivo: ocupa 100% da largura do topo do cartão. */
function BrowserWindow({ project, className }: { project: PortfolioProject; className: string }) {
  const domain = project.url?.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? "";
  const focus = project.media.focus === "left-bottom" ? "object-left-bottom" : "object-top";
  return (
    <div className={`relative w-full ${className} overflow-hidden`}>
      <div className="absolute inset-0 flex flex-col bg-white dark:bg-zinc-900">
        <div className="flex-none flex items-center gap-1.5 h-6 px-3 bg-zinc-100 border-b border-black/[0.08] dark:bg-zinc-800 dark:border-white/[0.10] transition-colors duration-300">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 min-w-0 truncate text-[9px] tracking-wide text-zinc-500 dark:text-zinc-400">{domain}</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.media.screenshot} alt={project.name} loading="lazy" className={`flex-1 min-h-0 w-full object-cover ${focus} origin-top transition-transform duration-700 group-hover:scale-[1.04]`} />
      </div>
    </div>
  );
}

function ProjectCard({ project, featured }: { project: PortfolioProject; featured?: boolean }) {
  const { t } = useLanguage();
  const copy = t.projects[project.key];
  const visibleStack = featured ? project.stack : project.stack.slice(0, 4);
  const accent = ACCENT_STYLES[project.accent];
  const linkClass = `inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${accent.link}`;
  const iconSize = featured ? "h-12 w-12 sm:h-14 sm:w-14 sm:rounded-2xl" : "h-11 w-11";

  return (
    <GlassCard className={`group h-full flex flex-col p-0 overflow-hidden ${accent.border}`}>
      <div className={`bg-gradient-to-br ${accent.banner}`}>
        <BrowserWindow project={project} className={featured ? "h-48 sm:h-[17rem]" : "h-44"} />
      </div>

      <div className={`${featured ? "p-5 sm:p-8" : "p-5"} flex flex-col flex-1`}>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.media.icon} alt="" className={`flex-none object-cover rounded-xl ${iconSize} ${project.media.iconBg} ring-1 ring-black/10 shadow-md`} />
          <h3 className={`${featured ? "text-2xl" : "text-lg"} ${accent.title} font-bold tracking-tight transition-colors duration-300`}>{project.name}</h3>
          {featured && <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 border border-cyan-300/70 text-cyan-700 dark:bg-cyan-500/10 dark:border-cyan-500/30 dark:text-cyan-400 text-xs transition-colors duration-300">{t.projects.featured}</span>}
          {project.status === "live" && <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-300/70 text-zinc-600 dark:bg-white/[0.06] dark:border-white/[0.15] dark:text-zinc-300 text-[10px] font-semibold transition-colors duration-300">{t.projects.status?.live ?? "Live"}</span>}
        </div>
        <p className="text-zinc-500 dark:text-zinc-300 text-sm leading-relaxed flex-1 transition-colors duration-300">{copy.description}</p>
        <div className="flex flex-wrap gap-1.5 mt-5">{visibleStack.map((tech) => featured ? <Tag key={tech}>{tech}</Tag> : <SmallTag key={tech}>{tech}</SmallTag>)}</div>
        <div className="flex items-center gap-4 flex-wrap mt-5">
          {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className={linkClass}><ExternalLink size={14} />{t.projects.accessPlatform}</a>}
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}><GitHubIcon size={14} />{t.projects.githubLabel}</a>}
        </div>
      </div>
    </GlassCard>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { t } = useLanguage();

  return <>
    <section ref={ref} className="relative py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 tracking-[0.2em] uppercase mb-3 transition-colors duration-300">{t.sections.projects}</motion.p>
        {t.projects.intro && <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.05 }} className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-2xl mb-8">{t.projects.intro}</motion.p>}
        <motion.div initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }} className="mb-5"><ProjectCard project={hobbymap} featured /></motion.div>
        <div className="grid md:grid-cols-3 gap-4">{portfolioProjects.filter((project) => project.key !== "hobbymap").map((project, index) => <motion.div key={project.key} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.18 + index * 0.08 }}><ProjectCard project={project} /></motion.div>)}</div>
      </div>
    </section>
  </>;
}
