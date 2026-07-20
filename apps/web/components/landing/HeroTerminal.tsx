"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Linux",
  "Git",
  "Prisma",
  "Swift",
  "SwiftUI",
  "Flutter",
  "Firebase",
  "CI/CD",
  "AI",
];

export default function HeroTerminal() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % technologies.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 40,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.8,
        delay: 0.4,
      }}
      className="relative"
    >
      {/* Glow */}

      <div className="absolute inset-0 rounded-3xl bg-purple-600/20 blur-3xl" />

      {/* Card */}

      <div className="glass-card relative overflow-hidden rounded-3xl border border-white/10">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">

          <div className="flex items-center gap-2">

            <div className="h-3 w-3 rounded-full bg-red-500" />

            <div className="h-3 w-3 rounded-full bg-yellow-500" />

            <div className="h-3 w-3 rounded-full bg-green-500" />

          </div>

          <span className="text-sm text-muted">
            stack-terminal
          </span>

        </div>

        {/* Body */}

        <div className="space-y-3 p-6">

          <div className="mb-6 text-sm text-muted">
            $ booting academy...
          </div>

          {technologies.map((tech, index) => (
            <motion.div
              key={tech}
              animate={{
                opacity: active === index ? 1 : 0.45,
                scale: active === index ? 1.02 : 1,
              }}
              transition={{
                duration: 0.25,
              }}
              className={`flex items-center justify-between rounded-xl px-4 py-3 transition-all ${
                active === index
                  ? "bg-emerald-500/10 border border-emerald-500/30"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3">

                <CheckCircle2
                  size={18}
                  className={
                    active === index
                      ? "text-emerald-400"
                      : "text-muted"
                  }
                />

                <span>{tech}</span>

              </div>

              <AnimatePresence mode="wait">

                {active === index && (
                  <motion.span
                    key={tech}
                    initial={{
                      opacity: 0,
                      x: 10,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    className="text-xs font-medium text-emerald-400"
                  >
                    Ready
                  </motion.span>
                )}

              </AnimatePresence>

            </motion.div>
          ))}

          <div className="mt-8 flex items-center text-sm text-muted">
            <span>$</span>

            <span className="ms-2">
              waiting for your first commit
            </span>

            <span className="ms-1 h-5 w-[2px] animate-pulse bg-white" />
          </div>

        </div>

      </div>
    </motion.div>
  );
}