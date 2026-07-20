"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Code2 } from "lucide-react";

export default function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative z-10"
    >
      {/* Badge */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2"
      >
        <Sparkles size={16} className="text-purple-400" />

        <span className="text-sm text-muted">
          آکادمی پروژه‌محور برنامه‌نویسی
        </span>
      </motion.div>

      {/* Title */}

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.25,
        }}
        className="mt-8 text-5xl font-black leading-tight lg:text-7xl"
      >
        <span className="gradient-text">
          Stack
        </span>

        <br />

        Academy
      </motion.h1>

      {/* Subtitle */}

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.45,
        }}
        className="mt-8 text-2xl font-bold lg:text-4xl"
      >
        از اولین خط کد

        <br />

        تا استخدام شدن.
      </motion.h2>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.6,
        }}
        className="mt-8 max-w-xl leading-9 text-muted"
      >
        برنامه‌نویسی را به‌صورت کاملاً پروژه‌محور یاد بگیر.

        <br />

        از Frontend و Backend گرفته تا Mobile، DevOps، Cloud و هوش مصنوعی.

        <br />

        هدف فقط آموزش نیست؛ ساختن یک برنامه‌نویس حرفه‌ای برای بازار کار است.
      </motion.p>

      {/* Technologies */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.8,
        }}
        className="mt-8 flex flex-wrap gap-3"
      >
        {[
          "Next.js",
          "NestJS",
          "React",
          "TypeScript",
          "Swift",
          "Flutter",
        ].map((item) => (
          <div
            key={item}
            className="glass-card rounded-full px-4 py-2 text-sm"
          >
            {item}
          </div>
        ))}
      </motion.div>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1,
        }}
        className="mt-10 flex flex-col gap-4 sm:flex-row"
      >
        <button className="btn-primary gap-2">
          شروع یادگیری

          <ArrowLeft size={18} />
        </button>

        <button className="btn-secondary gap-2">
          <Code2 size={18} />

          مشاهده مسیرها
        </button>
      </motion.div>

      {/* Bottom Info */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.2,
        }}
        className="mt-12 flex flex-wrap gap-8"
      >
        <div>
          <div className="text-3xl font-black gradient-text">
            +300
          </div>

          <div className="mt-2 text-sm text-muted">
            دانشجو
          </div>
        </div>

        <div>
          <div className="text-3xl font-black gradient-text">
            92%
          </div>

          <div className="mt-2 text-sm text-muted">
            ورود به بازار کار
          </div>
        </div>

        <div>
          <div className="text-3xl font-black gradient-text">
            10+
          </div>

          <div className="mt-2 text-sm text-muted">
            مسیر تخصصی
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}