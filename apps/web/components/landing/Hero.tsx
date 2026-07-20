import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroTerminal from "./HeroTerminal";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-40 pb-24"
    >
      <HeroBackground />

      <div className="container relative z-10">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          <HeroContent />

          <HeroTerminal />

        </div>

      </div>
    </section>
  );
}