import { AnimatePresence, motion } from "framer-motion";
import { CloudOff, ExternalLink, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useTranslation } from "react-i18next";
import type { Project } from "../../data/project.data";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const { t } = useTranslation();
  // Translated list (challenges / solutions / learnings) for the open project.
  // If the key is missing, t() returns the key as a string: use an empty list
  const list = (field: string): string[] => {
    const value = t(`projects.items.${project?.id}.${field}`, {
      returnObjects: true,
    });
    return Array.isArray(value) ? (value as string[]) : [];
  };
  const challenges = list("challenges");
  const solutions = list("solutions");
  const learnings = list("learnings");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-linear-to-b from-white/10 to-white/5 backdrop-blur-sm border border-white/20 p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
            >
              <X size={24} />
            </motion.button>

            <div className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {project.title}
                </h2>
                <div className="flex items-center gap-4 text-gray-400">
                  <span className="text-sm">{project.year}</span>
                  <div className="w-1 h-1 rounded-full bg-gray-600" />
                  <p className="text-sm">
                    {t("projects.modal.technologies", { count: project.tech.length })}
                  </p>
                </div>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed">
                {t(`projects.items.${project.id}.description`)}
              </p>

              <div>
                <h3 className="text-white font-semibold mb-3">
                  {t("projects.modal.technologiesTitle")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm border border-indigo-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {challenges.length > 0 && (
                <div>
                  <h3 className="text-white font-semibold mb-3">
                    {t("projects.modal.challenges")}
                  </h3>
                  <ul className="space-y-2">
                    {challenges.map((challenge, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <span className="text-indigo-400 mt-1">•</span>
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {solutions.length > 0 && (
                <div>
                  <h3 className="text-white font-semibold mb-3">
                    {t("projects.modal.solutions")}
                  </h3>
                  <ul className="space-y-2">
                    {solutions.map((solution, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <span className="text-purple-400 mt-1">•</span>
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {learnings.length > 0 && (
                <div>
                  <h3 className="text-white font-semibold mb-3">
                    {t("projects.modal.learnings")}
                  </h3>
                  <ul className="space-y-2">
                    {learnings.map((learning, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <span className="text-green-400 mt-1">✓</span>
                        {learning}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4 border-t border-white/10">
                {project.liveUrl && (
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-lg bg-linear-to-r from-indigo-500 to-purple-500 text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink size={18} />
                    {t("projects.modal.viewProject")}
                  </motion.a>
                )}
                {project.codeUrl && (
                  <motion.a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-lg border border-gray-400 text-white font-medium flex items-center justify-center gap-2 hover:border-gray-300 hover:bg-white/5 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <SiGithub size={18} />
                    {t("projects.modal.viewCode")}
                  </motion.a>
                )}
                {!project.liveUrl && (
                  <span className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <CloudOff size={16} aria-hidden="true" />
                    {t("projects.badges.offline")}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
