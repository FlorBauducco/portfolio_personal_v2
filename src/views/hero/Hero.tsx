import { FolderGit2, Mail, MapPin, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { Trans, useTranslation } from "react-i18next";
import { CustomOpenToWorkBadge } from "../../components/custom/CustomOpenToWorkBadge";
import { scrollToSection } from "../../utils/utils";

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      // More padding on top than bottom to compensate for the fixed nav
      className="relative mx-auto flex min-h-screen w-full max-w-6xl scroll-mt-28 flex-col items-center justify-center px-4 pt-32 pb-20 text-center sm:px-6 sm:pt-44 sm:pb-20"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:gap-20">
        <div className="flex shrink-0 flex-col items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            // Shadow here, not on the img: the img's mask would cut it into a box
            className="drop-shadow-[0_20px_40px_oklch(0.62_0.2_290/0.25)]"
          >
            <motion.img
              src="/avatar3D.webp"
              alt={t("hero.avatarAlt")}
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-56 w-56 object-contain mask-b-from-50% md:h-80 md:w-80"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            // Above the avatar so the floating/hover animation never covers it
            className="relative z-10"
          >
            <CustomOpenToWorkBadge />
          </motion.div>
        </div>

        <div className="flex flex-col items-center md:items-start md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="font-mono text-sm uppercase tracking-[0.25em] text-muted-foreground"
          >
            {t("hero.greeting")}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-2 text-balance text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">Florencia Bauducco</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            <Trans
              i18nKey="hero.tagline"
              components={{
                highlight: <span className="font-semibold text-foreground" />,
              }}
            />
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.36 }}
        className="mt-14 flex flex-col items-center gap-3 sm:flex-row"
      >
        <button
          type="button"
          onClick={() => scrollToSection("projects")}
          className="cursor-pointer group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] glow-violet"
        >
          <FolderGit2 className="h-4 w-4" />
          {t("hero.viewProjects")}
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("contact")}
          className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          <Mail className="h-4 w-4" />
          {t("hero.contactMe")}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 flex items-center gap-1.5 text-sm text-muted-foreground"
      >
        <MapPin className="h-4 w-4" />
        {t("common.location")}
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label={t("hero.scrollToAbout")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { delay: 1, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.button>
    </section>
  );
};
