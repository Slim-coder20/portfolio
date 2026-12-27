import { STEPS } from "../content/home";

export const Process = () => (
  <section id="methode" className="py-24">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-secondary-foreground">
        Comment je{" "}
        <span className="font-serif italic font-normal text-white">travaille.</span>
      </h2>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((step, idx) => (
          <li key={step.title} className="glass rounded-2xl p-6">
            <span className="text-sm font-semibold text-primary">{idx + 1}</span>
            <h3 className="text-xl font-semibold mt-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground mt-2">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
