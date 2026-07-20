"use client";

import { motion } from "framer-motion";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "NestJS",
  "Node.js",
  "Prisma",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Linux",
  "Git",
  "GitHub",
  "Swift",
  "SwiftUI",
  "Flutter",
  "Firebase",
  "REST API",
  "CI/CD",
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="py-28"
    >
      <div className="container">

        <div className="mx-auto max-w-3xl text-center">

          <span className="glass-card rounded-full px-4 py-2 text-sm">
            Technologies
          </span>

          <h2 className="mt-6 text-4xl font-black lg:text-5xl">

            ابزارهایی که
            <span className="gradient-text">
              {" "}واقعاً استفاده می‌شوند
            </span>

          </h2>

          <p className="mt-6 leading-9 text-muted">
            به جای آموزش مفاهیم قدیمی، با ابزارهایی کار می‌کنی که
            در شرکت‌های نرم‌افزاری واقعی استفاده می‌شوند.
          </p>

        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-4">

          {technologies.map((tech, index) => (

            <motion.div
              key={tech}
              initial={{
                opacity: 0,
                scale: .8,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * .04,
              }}
              whileHover={{
                scale: 1.08,
                y: -4,
              }}
              className="glass-card cursor-default rounded-full border border-white/10 px-5 py-3 transition hover:border-purple-500/40 hover:shadow-[0_0_30px_rgba(147,51,234,.25)]"
            >
              {tech}
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}