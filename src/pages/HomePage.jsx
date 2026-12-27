import { Navbar } from "../layout/Navbar";
import { Hero } from "../section/Hero";
import { About } from "../section/About";
import { Projects } from "../section/Projects";
import { Contact } from "../section/Contact";
import { Diplome } from "../section/Diplome";
import { Footer } from "../layout/Footer";
import { Services } from "../section/Services";
import { Process } from "../section/Process";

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
        <Diplome />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};
