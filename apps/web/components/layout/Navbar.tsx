"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";

const links = [
  {
    title: "خانه",
    href: "#hero",
  },
  {
    title: "مسیرهای یادگیری",
    href: "#paths",
  },
  {
    title: "تکنولوژی‌ها",
    href: "#technologies",
  },
  {
    title: "درباره",
    href: "#about",
  },
  {
    title: "تماس",
    href: "#contact",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const listener = () => {
      setScrolled(window.scrollY > 20);
    };

    listener();

    window.addEventListener("scroll", listener);

    return () => window.removeEventListener("scroll", listener);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="container">

          <div
            className={`flex items-center justify-between rounded-2xl border px-6 transition-all duration-300 ${
              scrolled
                ? "glass-card shadow-2xl"
                : "border-transparent"
            } h-16`}
          >
            {/* Logo */}

            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <div className="gradient-primary flex h-11 w-11 items-center justify-center rounded-xl">

                <Code2 size={20} />

              </div>

              <div>

                <div className="text-lg font-extrabold">
                  Stack
                </div>

                <div className="text-xs text-muted">
                  Academy
                </div>

              </div>

            </Link>

            {/* Desktop */}

            <nav className="hidden items-center gap-8 lg:flex">

              {links.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="text-sm text-muted transition hover:text-white"
                >
                  {item.title}
                </a>
              ))}

            </nav>

            {/* Right */}

            <div className="hidden lg:flex">

              <button className="btn-primary">

                ثبت نام

              </button>

            </div>

            {/* Mobile */}

            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden"
            >
              <Menu size={28} />
            </button>

          </div>

        </div>
      </header>

      {/* Mobile Menu */}

      <AnimatePresence>

        {mobileOpen && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur"
          >

            <motion.div
              initial={{
                x: 300,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: 300,
              }}
              transition={{
                type: "spring",
                damping: 24,
              }}
              className="absolute end-0 top-0 flex h-full w-80 flex-col border-s glass-card p-8"
            >

              <div className="mb-10 flex items-center justify-between">

                <div className="text-xl font-bold">

                  Stack

                </div>

                <button
                  onClick={() => setMobileOpen(false)}
                >
                  <X />
                </button>

              </div>

              <div className="flex flex-col gap-6">

                {links.map((item) => (

                  <a
                    key={item.title}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-lg transition hover:text-purple-400"
                  >
                    {item.title}
                  </a>

                ))}

              </div>

              <div className="mt-auto">

                <button className="btn-primary w-full">

                  شروع یادگیری

                </button>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}