import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Fearutes";
import LearningPath from "@/components/landing/LearningPath";
import Technologies from "@/components/landing/Technologies";
import Stats from "@/components/landing/Stats";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <LearningPath />
      <Technologies />
      <Stats />
      <CTA />
      <Footer />
    </>
  );
}