import { AppWindow, ArrowUpRight, Bot, Check, Workflow } from "lucide-react";
import { SERVICES } from "../content/home";

const ICONS = { AppWindow, Bot, Workflow };

export const Services = () => (
  <section id="services" className="py-32 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
          Services
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 text-secondary-foreground">
          Ce que je peux{" "}
          <span className="font-serif italic font-normal text-white">
            faire pour vous.
          </span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => {
          const Icon = ICONS[service.icon];
          return (
            <article key={service.name} className="glass rounded-2xl p-8 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-primary font-medium">{service.name}</p>
                <h3 className="text-2xl font-semibold">{service.title}</h3>
              </div>
              <p className="text-muted-foreground">{service.text}</p>
              <ul className="space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              {service.example && (
                <p className="mt-auto text-sm text-muted-foreground border-t border-border pt-4">
                  {service.example}
                </p>
              )}
              {service.link && (
                <a
                  href={service.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1 text-sm text-primary border-t border-border pt-4 hover:underline"
                >
                  {service.link.label}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
