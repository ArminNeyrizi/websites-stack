"use client";

import Link from "next/link";
import { Code2 } from "lucide-react";

const navigation = [
  { title: "خانه", href: "#hero" },
  { title: "مسیرها", href: "#features" },
  { title: "رودمپ", href: "#paths" },
  { title: "تکنولوژی‌ها", href: "#technologies" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          {/* Brand */}
          <div className="max-w-md">
            <Link href="/" className="flex items-center gap-3">
              <div className="gradient-primary flex h-11 w-11 items-center justify-center rounded-xl">
                <Code2 size={20} />
              </div>

              <div>
                <h3 className="text-xl font-black">Stack</h3>
                <p className="text-sm text-muted">Academy</p>
              </div>
            </Link>

            <p className="mt-5 leading-8 text-muted">
              آموزش پروژه‌محور برنامه‌نویسی برای تبدیل شدن به یک
              Software Engineer حرفه‌ای.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-6">
            {navigation.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="text-muted transition-colors hover:text-white"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-muted lg:flex-row">
          <span>© {new Date().getFullYear()} Stack Academy</span>

          <span>Built with Next.js & TypeScript</span>
        </div>
      </div>
    </footer>
  );
}