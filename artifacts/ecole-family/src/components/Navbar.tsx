import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { getWhatsAppLink, WA_MESSAGES } from "@/config";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Angličtina", path: "/anglictina" },
    { name: "Francouzština", path: "/francouzstina" },
    { name: "Španělština", path: "/spanelstina" },
    { name: "Němčina", path: "/nemcina" },
    { name: "Italština", path: "/italstina" },
    { name: "O nás", path: "/o-nas" },
    { name: "Kontakt", path: "/kontakt" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav py-2" : "bg-transparent py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 z-50">
            <img
              src={`${import.meta.env.BASE_URL}images/ecole-family-logo-new.png`}
              alt="Écôle Family"
              className="h-14 w-auto object-contain"
              style={{ mixBlendMode: "multiply" }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-secondary hover:text-primary ${
                  location === link.path ? "text-primary bg-secondary/50" : "text-foreground/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* WhatsApp CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href={getWhatsAppLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener"
              className="pill-button-whatsapp px-5 py-2.5 text-sm"
              data-cta="nav-whatsapp"
            >
              Napsat na WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 -mr-2 text-foreground z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transition-all duration-300 flex flex-col pt-28 px-6 ${
          mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex items-center mb-8">
          <img
            src={`${import.meta.env.BASE_URL}images/ecole-family-logo-new.png`}
            alt="Écôle Family"
            className="h-16 w-auto object-contain"
            style={{ mixBlendMode: "multiply" }}
          />
        </div>
        <nav className="flex flex-col gap-4 mb-10">
          <Link href="/" className="text-2xl font-bold pb-4 border-b border-border">Domů</Link>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className="text-2xl font-bold text-foreground/80 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <a
          href={getWhatsAppLink(WA_MESSAGES.general)}
          target="_blank"
          rel="noopener"
          className="pill-button-whatsapp w-full justify-center text-lg py-4"
        >
          Napsat na WhatsApp
        </a>
      </div>
    </header>
  );
}
