"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "+300",
    label: "دانشجو",
  },
  {
    value: "92%",
    label: "ورود به بازار کار",
  },
  {
    value: "10+",
    label: "مسیر تخصصی",
  },
  {
    value: "50+",
    label: "پروژه واقعی",
  },
];

export default function Stats() {
  return (
    <section className="py-24">
      <div className="container">

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((item, index) => (

            <motion.div
              key={item.label}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.08,
              }}
              className="glass-card rounded-3xl p-8 text-center"
            >
              <div className="gradient-text text-5xl font-black">

                {item.value}

              </div>

              <div className="mt-4 text-muted">

                {item.label}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}