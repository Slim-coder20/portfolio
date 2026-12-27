import { Navbar } from "../shared/layout/Navbar";
import { Hero } from "../features/home/Hero";
import { About } from "../features/about/About";
import { Projects } from "../features/projects/Projects";
import { Contact } from "../features/contact/Contact";
import { Footer } from "../shared/layout/Footer";
import { Services } from "../features/home/Services";
import { Process } from "../features/home/Process";

export const HomePage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};
