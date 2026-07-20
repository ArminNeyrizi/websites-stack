"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Smartphone,
  Server,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Frontend",

    description:
      "رابط‌های کاربری سریع، مدرن و مقیاس‌پذیر با جدیدترین تکنولوژی‌های وب.",

    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
    ],

    projects: "۸ پروژه",

    icon: Code2,
  },

  {
    title: "Backend",

    description:
      "طراحی API، معماری نرم‌افزار و پایگاه داده برای پروژه‌های واقعی.",

    technologies: [
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Prisma",
    ],

    projects: "۷ پروژه",

    icon: Database,
  },

  {
    title: "Mobile",

    description:
      "ساخت اپلیکیشن‌های iOS و Cross Platform با رویکرد پروژه‌محور.",

    technologies: [
      "Swift",
      "SwiftUI",
      "Flutter",
      "Firebase",
    ],

    projects: "۶ پروژه",

    icon: Smartphone,
  },

  {
    title: "DevOps",

    description:
      "استقرار، مانیتورینگ و خودکارسازی فرایند توسعه و انتشار.",

    technologies: [
      "Docker",
      "Linux",
      "GitHub Actions",
      "Nginx",
      "CI/CD",
    ],

    projects: "۵ پروژه",

    icon: Server,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-28"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="glass-card rounded-full px-4 py-2 text-sm">
            مسیرهای تخصصی
          </span>

          <h2 className="mt-6 text-4xl font-black lg:text-5xl">
            چه چیزی{" "}
            <span className="gradient-text">
              یاد می‌گیری؟
            </span>
          </h2>

          <p className="mt-6 leading-9 text-muted">
            از اولین خط کد تا ساخت پروژه‌های واقعی و ورود به بازار کار،
            همه چیز را قدم‌به‌قدم یاد می‌گیری.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.12,
              }}
              viewport={{
                once: true,
              }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}