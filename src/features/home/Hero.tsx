import { HERO } from "./content";

export const Hero = () => (
  <section className="container mx-auto px-6 pt-32 pb-16 md:pt-40">
    <div className="flex flex-col-reverse md:flex-row md:items-center gap-10">
      <div className="flex-1 space-y-6">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.08] animate-fade-in">
          {HERO.title} <span className="text-primary">{HERO.highlight}</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl animate-fade-in animation-delay-100">
          {HERO.paragraph}
        </p>
        <a
          href="#projects"
          className="inline-block text-primary underline underline-offset-8 hover:no-underline animate-fade-in animation-delay-200"
        >
          Voir mes réalisations
        </a>
      </div>
      <img
        src="/profile.png"
        alt="Portrait de Slim Abida"
        className="w-52 h-52 md:w-72 md:h-72 lg:w-80 lg:h-80 shrink-0 self-center rounded-full object-cover animate-fade-in animation-delay-200"
      />
    </div>
  </section>
);
