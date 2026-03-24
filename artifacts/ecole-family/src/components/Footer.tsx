import { Link } from "wouter";
import { CONTACT_EMAIL } from "@/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D0A14] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <img 
              src={`${import.meta.env.BASE_URL}images/ecole-family-logo.png`} 
              alt="Écôle Family" 
              className="h-12 w-auto object-contain mb-6"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <p className="text-white/60 text-lg leading-relaxed max-w-md">
              Individuální online lekce angličtiny, francouzštiny, španělštiny, němčiny a italštiny. Přestaňte se jazyky učit, začněte jimi mluvit.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide text-white/90">Kurzy</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="/anglictina" className="hover:text-primary transition-colors">Angličtina</Link></li>
              <li><Link href="/francouzstina" className="hover:text-primary transition-colors">Francouzština</Link></li>
              <li><Link href="/spanelstina" className="hover:text-primary transition-colors">Španělština</Link></li>
              <li><Link href="/nemcina" className="hover:text-primary transition-colors">Němčina</Link></li>
              <li><Link href="/italstina" className="hover:text-primary transition-colors">Italština</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide text-white/90">O nás</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="/o-nas" className="hover:text-primary transition-colors">Náš příběh</Link></li>
              <li><Link href="/kontakt" className="hover:text-primary transition-colors">Kontakt</Link></li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary transition-colors block mt-6">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center md:text-left text-white/40 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {currentYear} Écôle Family. Všechna práva vyhrazena.</p>
          <div className="w-12 h-1 rounded-full" style={{ background: "linear-gradient(90deg, hsl(278 60% 46%), hsl(293 85% 61%))" }}></div>
        </div>
      </div>
    </footer>
  );
}
