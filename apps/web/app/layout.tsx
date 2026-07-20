import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://stackacademy.ir"),
  title: {
    default: "Stack Academy",
    template: "%s | Stack Academy",
  },
  description:
    "آکادمی تخصصی برنامه‌نویسی؛ آموزش پروژه‌محور فرانت‌اند، بک‌اند، موبایل، DevOps و هوش مصنوعی.",
  keywords: [
    "Stack Academy",
    "Next.js",
    "NestJS",
    "React",
    "Swift",
    "Flutter",
    "Programming",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased bg-noise">
        {children}
      </body>
    </html>
  );
}