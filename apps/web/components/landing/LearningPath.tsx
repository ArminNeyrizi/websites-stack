"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Monitor,
  Server,
  Database,
  Boxes,
  Briefcase,
} from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "مبانی",
    description: "Programming Fundamentals",
  },
  {
    icon: Monitor,
    title: "Frontend",
    description: "React + Next.js",
  },
  {
    icon: Server,
    title: "Backend",
    description: "NestJS + APIs",
  },
  {
    icon: Database,
    title: "Database",
    description: "PostgreSQL + Redis",
  },
  {
    icon: Boxes,
    title: "Deployment",
    description: "Docker + Linux",
  },
  {
    icon: Briefcase,
    title: "استخدام",
    description: "Real Projects",
  },
];

export default function LearningPath() {
  return (
    <section
      id="paths"
      className="py-28"
    >
      <div className="container">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="glass-card rounded-full px-4 py-2 text-sm">
            Roadmap
          </span>

          <h2 className="mt-6 text-4xl font-black lg:text-5xl">
            مسیر تبدیل شدن به یک
            <span className="gradient-text"> Software Engineer </span>
          </h2>

          <p className="mt-6 leading-9 text-muted">
            هر مرحله روی مرحله قبل ساخته می‌شود؛
            از پایه تا اولین موقعیت شغلی.
          </p>

        </div>

        <div className="grid gap-6 lg:grid-cols-6">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                className="group relative"
              >
                <div className="glass-card rounded-3xl p-6 transition duration-300 group-hover:-translate-y-2 group-hover:border-purple-500/40">

                  <div className="gradient-primary flex h-14 w-14 items-center justify-center rounded-2xl">

                    <Icon size={26} />

                  </div>

                  <div className="mt-6 text-sm text-purple-300">

                    مرحله {index + 1}

                  </div>

                  <h3 className="mt-2 text-xl font-bold">

                    {step.title}

                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">

                    {step.description}

                  </p>

                </div>

                {index !== steps.length - 1 && (
                  <div className="absolute top-12 -left-3 hidden h-px w-6 bg-white/15 lg:block" />
                )}
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}