import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";
import {
  CustomSection,
  CustomSectionHeading,
} from "../../components/custom/CustomSection";
import { accentBar, accentGlow } from "../../utils/lib/Index";
import { cn } from "../../utils/utils";
import { projects, type Project } from "../../data/project.data";
import { ProjectModal } from "./ProjectModal";
import { CustomTechChip } from "../../components/custom/CustomTechChip";

export function Projects() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <CustomSection id="projects">
      <CustomSectionHeading
        eyebrow={t("projects.eyebrow")}
        title={t("projects.title")}
        description={t("projects.description")}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -6, scale: 1.01 }}
            className={cn(
              "group relative overflow-hidden rounded-2xl border border-border bg-card text-left transition-shadow cursor-pointer",
              accentGlow[project.accent],
              // Featured: full width, image left / text right on large screens
              project.featured && "sm:col-span-2 lg:grid lg:grid-cols-5",
            )}
            aria-label={t("projects.openDetails", { title: project.title })}
          >
            <span
              className={cn(
                "absolute inset-x-0 top-0 z-10 h-1",
                accentBar[project.accent],
              )}
            />
            <div
              className={cn(
                "relative aspect-16/10 w-full overflow-hidden",
                project.featured && "lg:col-span-3 lg:aspect-auto lg:min-h-80",
              )}
            >
              <img
                src={project.image || "/placeholder.svg"}
                alt={t("projects.previewAlt", { title: project.title })}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className={cn(
                  "absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent",
                  project.featured && "lg:bg-linear-to-l",
                )}
              />
              <ProjectStatusBadge project={project} />
            </div>

            <div
              className={cn(
                "p-5",
                project.featured &&
                  "lg:col-span-2 lg:flex lg:flex-col lg:justify-center lg:p-8",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h3
                  className={cn(
                    "text-xl font-semibold tracking-tight",
                    project.featured && "lg:text-2xl",
                  )}
                >
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {project.year}
                </span>
              </div>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {t(`projects.items.${project.id}.summary`)}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {(project.featured
                  ? project.tech
                  : project.tech.slice(0, 4)
                ).map((tech) => (
                  <CustomTechChip key={tech} name={tech} />
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1 font-medium text-foreground transition-colors group-hover:text-violet">
                  {t("projects.viewDetails")}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                {project.codeUrl && (
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </CustomSection>
  );
}

// Badges over the card image: "Live" (inProduction), "Training" (training)
// and "Not available online" (no liveUrl)
function ProjectStatusBadge({ project }: { project: Project }) {
  const { t } = useTranslation();

  const showOffline = !project.liveUrl;
  if (!project.inProduction && !project.training && !showOffline) return null;

  // Several badges can show at once (e.g. a training project without a demo)
  return (
    <span className="absolute top-4 left-4 flex flex-wrap gap-2">
      {project.inProduction && (
        <span className={cn(badgeClass, "gap-2 border-emerald-400/40 text-white")}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {t("projects.badges.live")}
        </span>
      )}
      {project.training && (
        <span className={cn(badgeClass, "gap-1.5 border-sky-400/40 text-white")}>
          <GraduationCap className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
          {t("projects.badges.training")}
        </span>
      )}
      {showOffline && (
        <span className={cn(badgeClass, "border-white/15 text-white/70")}>
          {t("projects.badges.offline")}
        </span>
      )}
    </span>
  );
}

const badgeClass =
  "inline-flex items-center rounded-full border bg-black/60 px-3 py-1 text-xs font-medium backdrop-blur-sm";
