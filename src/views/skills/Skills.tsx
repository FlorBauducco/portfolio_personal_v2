import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { RotateCcw } from "lucide-react";
import {
  CustomSection,
  CustomSectionHeading,
} from "../../components/custom/CustomSection";
import { cn } from "../../utils/utils";
import { skillCategories, type SkillCategory } from "../../data/skills.data";
import { accentIcon } from "../../utils/lib/Index";

export function Skills() {
  const { t } = useTranslation();
  // Which cards are showing their back face, by category id
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const allFlipped = skillCategories.every((cat) => flipped[cat.id]);

  const toggleCard = (id: string) =>
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleAll = () =>
    setFlipped(
      Object.fromEntries(skillCategories.map((cat) => [cat.id, !allFlipped])),
    );

  return (
    <CustomSection id="skills">
      <CustomSectionHeading
        eyebrow={t("skills.eyebrow")}
        title={t("skills.title")}
        description={t("skills.description")}
      />

      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-violet/40 hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {allFlipped ? t("skills.hideAll") : t("skills.showAll")}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full"
          >
            <SkillFlipCard
              category={cat}
              isFlipped={!!flipped[cat.id]}
              onToggle={() => toggleCard(cat.id)}
            />
          </motion.div>
        ))}
      </div>
    </CustomSection>
  );
}

interface SkillFlipCardProps {
  category: SkillCategory;
  isFlipped: boolean;
  onToggle: () => void;
}

// Shared styles for both faces. Both sit in the same grid cell (1 / 1),
// so the card takes the height of the taller face.
const faceClass =
  "[grid-area:1/1] flex flex-col rounded-2xl border border-border bg-card p-5 backface-hidden transition-[border-color,opacity] duration-300 group-hover:border-violet/40 sm:p-6";

function SkillFlipCard({ category, isFlipped, onToggle }: SkillFlipCardProps) {
  const { t } = useTranslation();
  const Icon = category.icon;
  const title = t(`skills.categories.${category.id}.title`);

  return (
    // Native <button>: click, Enter and Space work without extra code
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isFlipped}
      className="group h-full w-full cursor-pointer rounded-2xl text-left perspective-distant transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
    >
      {/* Rotates 180° to show the back. With reduced motion it doesn't rotate: faces fade instead */}
      <span
        className={cn(
          "grid h-full transform-3d transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isFlipped && "rotate-y-180 motion-reduce:rotate-y-0",
        )}
      >
        {/* Front face */}
        <span
          aria-hidden={isFlipped}
          className={cn(faceClass, isFlipped && "motion-reduce:opacity-0")}
        >
          <span
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full",
              accentIcon[category.accent],
            )}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="mt-4 block text-xl font-semibold tracking-tight">
            {title}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {t(`skills.categories.${category.id}.subtitle`)}
          </span>
          <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs">
            <span className="font-mono text-muted-foreground">
              {t("skills.count", { count: category.skills.length })}
            </span>
            <span className="text-muted-foreground transition-colors group-hover:text-violet">
              {t("skills.flipHint")}
            </span>
          </span>
        </span>

        {/* Back face: starts rotated 180° so it faces forward when the card flips */}
        <span
          aria-hidden={!isFlipped}
          className={cn(
            faceClass,
            "rotate-y-180 motion-reduce:rotate-y-0",
            !isFlipped && "motion-reduce:opacity-0",
          )}
        >
          <span className="mb-4 flex items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {title}
            </span>
            <RotateCcw
              className="h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
          </span>
          <span className="grid grid-cols-2 gap-2 lg:grid-cols-3">
            {category.skills.map((skill) => {
              const SkillIcon = skill.icon;
              return (
                <span
                  key={skill.name}
                  className="flex min-w-0 items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-2 text-sm font-medium"
                >
                  <SkillIcon
                    className="h-4 w-4 shrink-0"
                    style={{ color: skill.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate text-muted-foreground">
                    {skill.name}
                  </span>
                </span>
              );
            })}
          </span>
        </span>
      </span>
    </button>
  );
}
