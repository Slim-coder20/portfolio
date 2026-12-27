import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "./content";

export const Services = () => (
  <section id="services" className="container mx-auto px-6 py-16">
    <h2 className="sr-only">Services</h2>
    {SERVICES.map((service) => (
      <article
        key={service.name}
        className="grid lg:grid-cols-2 gap-6 lg:gap-12 py-10 border-t border-border"
      >
        <h3 className="text-2xl md:text-3xl font-semibold">{service.name}</h3>
        <div className="space-y-4">
          <p className="text-lg text-primary">{service.title}</p>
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
            <p className="text-sm text-muted-foreground">{service.example}</p>
          )}
          {service.link && (
            <a
              href={service.link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              {service.link.label}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    ))}
  </section>
);
