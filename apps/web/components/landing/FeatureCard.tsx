"use client";

import { motion } from "framer-motion";
import {
  ArrowUpLeft,
  LucideIcon,
} from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  technologies: string[];
  projects: string;
  icon: LucideIcon;
}

export default function FeatureCard({
  title,
  description,
  technologies,
  projects,
  icon: Icon,
}: FeatureCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -10,
        transition: {
          duration: 0.25,
        },
      }}
      className="group glass-card relative overflow-hidden rounded-3xl p-7"
    >
      {/* Glow */}

      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">

        <div className="absolute -top-24 end-[-40px] h-56 w-56 rounded-full bg-purple-600/20 blur-3xl" />

      </div>

      {/* Header */}

      <div className="relative flex items-center justify-between">

        <div className="gradient-primary flex h-14 w-14 items-center justify-center rounded-2xl">

          <Icon size={26} />

        </div>

        <ArrowUpLeft
          size={22}
          className="transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />

      </div>

      {/* Title */}

      <h3 className="mt-7 text-2xl font-extrabold">

        {title}

      </h3>

      {/* Description */}

      <p className="mt-4 leading-8 text-muted">

        {description}

      </p>

      {/* Divider */}

      <div className="my-7 h-px bg-white/10" />

      {/* Technologies */}

      <div className="flex flex-wrap gap-2">

        {technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm transition group-hover:border-purple-500/40"
          >
            {tech}
          </span>
        ))}

      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <span className="text-sm text-muted">

          پروژه‌های عملی

        </span>

        <span className="font-bold gradient-text">

          {projects}

        </span>

      </div>
    </motion.article>
  );
}