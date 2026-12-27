import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Réalisations" },
  { href: "#about", label: "À propos" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="absolute top-0 inset-x-0 z-40">
        <div className="container mx-auto px-6 py-8 flex items-center justify-between gap-4">
          <a href="#" className="text-xl font-extrabold tracking-tight">
            SLIM<span className="text-primary">.DEV</span>
          </a>
          <p className="text-sm text-muted-foreground text-right">
            Développeur web indépendant
          </p>
        </div>
      </header>

      {/* Menu flottant en bas de l'écran */}
      <nav
        aria-label="Menu principal"
        className="fixed bottom-4 inset-x-4 z-50 flex flex-col items-center gap-2 pointer-events-none"
      >
        {isMenuOpen && (
          <div
            id="menu-mobile"
            className="md:hidden pointer-events-auto w-full max-w-sm rounded-3xl bg-secondary border border-border p-3 flex flex-col shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="px-4 py-3 rounded-2xl hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
        <div className="pointer-events-auto flex items-center gap-1 p-2 rounded-full bg-secondary border border-border shadow-2xl text-sm">
          <button
            type="button"
            className="md:hidden p-3 rounded-full"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="hidden md:flex items-center">
            {navLinks.slice(0, -1).map((link) => (
              <a key={link.href} href={link.href} className="px-5 py-3 rounded-full hover:text-primary">
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={closeMenu}
            className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 whitespace-nowrap"
          >
            Parler de votre projet
          </a>
        </div>
      </nav>
    </>
  );
};
