import {
  Code2,
  Database,
  Wrench,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiDocker,
  SiUnity,
  SiPnpm,
  SiVite,
  SiNotion,
  SiSlack,
  SiDiscord,
  SiFigma,
  SiJira,
  SiClaude,
  SiOpenai,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { VscVscode, VscTerminal } from "react-icons/vsc";

export interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

export interface SkillCategory {
  id: string;
  icon: LucideIcon;
  accent: "violet" | "blue" | "cyan";
  skills: Skill[];
}

// To add a technology, add one line to its category's `skills` list
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    icon: Code2,
    accent: "violet",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    id: "backend",
    icon: Database,
    accent: "blue",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#E5E7EB" },
      { name: "SQL", icon: TbSql, color: "#E5E7EB" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    id: "tools",
    icon: Wrench,
    accent: "cyan",
    skills: [
      { name: "VS Code", icon: VscVscode, color: "#0098FF" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#E5E7EB" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Unity", icon: SiUnity, color: "#E5E7EB" },
      { name: "Terminal", icon: VscTerminal, color: "#E5E7EB" },
      { name: "pnpm", icon: SiPnpm, color: "#F69220" },
    ],
  },
  {
    id: "apps",
    icon: Sparkles,
    accent: "violet",
    skills: [
      { name: "Notion", icon: SiNotion, color: "#E5E7EB" },
      { name: "Slack", icon: SiSlack, color: "#4A154B" },
      { name: "Discord", icon: SiDiscord, color: "#5865F2" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Jira", icon: SiJira, color: "#0052CC" },
      { name: "Claude", icon: SiClaude, color: "#F24E1E" },
      { name: "ChatGPT", icon: SiOpenai, color: "#E5E7EB" },
    ],
  },
];
