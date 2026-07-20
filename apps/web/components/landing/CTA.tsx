"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32">
      <div className="container">

        <motion.div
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
          className="glass-card relative overflow-hidden rounded-[32px] p-10 text-center lg:p-16"
        >
          {/* Glow */}

          <div className="absolute inset-0 -z-10">

            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[120px]" />

          </div>

          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">

            Stack Academy

          </span>

          <h2 className="mt-8 text-4xl font-black leading-tight lg:text-6xl">

            آماده‌ای برنامه‌نویسی
            <br />
            را حرفه‌ای شروع کنی؟

          </h2>

          <p className="mx-auto mt-8 max-w-2xl leading-9 text-muted">

            یادگیری را با پروژه‌های واقعی شروع کن،
            مهارت بساز و برای ورود به بازار کار آماده شو.

          </p>

          <button className="btn-primary mx-auto mt-10 inline-flex items-center gap-3">

            شروع مسیر

            <ArrowLeft size={18} />

          </button>

        </motion.div>

      </div>
    </section>
  );
}