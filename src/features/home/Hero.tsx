import { Button } from "../../shared/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
} from "lucide-react";
import { AnimatedBorderButton } from "../../shared/components/AnimatedBorderButton";
import { HERO } from "./content";

const HERO_DOTS = Array.from({ length: 30 }, (_, i) => {
  const frac = (seed: number) => {
    const n = Math.sin(seed) * 10000;
    return n - Math.floor(n);
  };
  return {
    id: i,
    left: frac(i * 12.9898 + 78.233) * 100,
    top: frac(i * 93.9898 + 12.233) * 100,
    duration: 15 + frac(i * 45.123 + 3.14) * 20,
    delay: frac(i * 7.1 + 1.7) * 5,
  };
});

export const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {HERO_DOTS.map((dot) => (
          <div
            key={dot.id}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                {HERO.badge}
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in animation-delay-100">
                {HERO.title}{" "}
                <span className="text-primary glow-text whitespace-nowrap">{HERO.highlight}</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                {HERO.paragraph}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg" onClick={() => scrollToSection("contact")}>
                Parler de votre projet <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton as="a" href="#projects">
                Voir mes réalisations
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Me suivre :</span>
              {[
                { icon: Github, href: "https://github.com/Slim-coder20" },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/slim-abida-50161a35b/",
                },
              ].map((social, idx) => (
                <a
                  target="_blank"
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-linear-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile.png"
                  alt="Portrait de Slim Abida"
                  className="w-full aspect-4/5 object-cover rounded-2xl"
                />

              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#services"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Découvrir</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
