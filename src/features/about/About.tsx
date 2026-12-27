import type { AboutContent } from "../../../shared/types";
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import { useSectionContent } from "../../shared/api/useSectionContent";

const ICONS = { Code2, Rocket, Users, Lightbulb };

const DEFAULT_CONTENT: AboutContent = {
  badge: "À propos",
  headingLine1: "Votre projet web,",
  headingHighlight: "suivi par un seul interlocuteur.",
  paragraphs: [
    "Je m'appelle Slim Abida, je suis développeur web indépendant à Montrouge. J'accompagne les indépendants, les associations, les entreprises et les startups, de la première idée à la mise en ligne.",
  ],
  quote:
    "Un bon outil est un outil que vous utilisez sans avoir besoin de moi au quotidien.",
  highlights: [
    { icon: "Users", title: "Interlocuteur unique", description: "Vous échangez directement avec la personne qui développe." },
    { icon: "Lightbulb", title: "Langage clair", description: "Je vous explique les choix sans jargon." },
    { icon: "Rocket", title: "Avancement par étapes", description: "Vous voyez le projet évoluer et donnez vos retours." },
    { icon: "Code2", title: "Outil durable", description: "Un code propre, pensé pour évoluer avec votre activité." },
  ],
};

export const About = () => {
  const content = useSectionContent("about", DEFAULT_CONTENT);

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column  */}
          <div className="space-y-8">
            <div className="animate-fade-in ">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                {content.badge}{" "}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              {content.headingLine1}
              <span className="text-primary">
                {" "}
                {content.headingHighlight}
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              {content.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "{content.quote}"
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {content.highlights.map((item, idx) => {
              const Icon = ICONS[item.icon] ?? Code2;
              return (
                <div
                  key={idx}
                  className="glass p-6 rounded-2xl animate-fade-in"
                  style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
