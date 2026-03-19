import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white/80 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="Ecole Family Logo" 
                className="h-8 w-8 object-contain brightness-0 invert"
              />
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Écôle Family
              </span>
            </Link>
            <p className="text-white/60 max-w-sm mb-6 leading-relaxed">
              Přestaňte se učit jazyk, začněte jím mluvit. Individuální online lekce zaměřené na skutečnou komunikaci v reálném životě.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Jazykové kurzy</h4>
            <ul className="space-y-3">
              <li><Link href="/francouzstina" className="hover:text-primary-foreground transition-colors">Francouzština</Link></li>
              <li><Link href="/spanelstina" className="hover:text-primary-foreground transition-colors">Španělština</Link></li>
              <li><Link href="/anglictina" className="hover:text-primary-foreground transition-colors">Angličtina</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Kontakt</h4>
            <ul className="space-y-3">
              <li><Link href="/o-nas" className="hover:text-primary-foreground transition-colors">O nás</Link></li>
              <li><a href="mailto:info@ecolefamily.cz" className="hover:text-primary-foreground transition-colors">info@ecolefamily.cz</a></li>
              <li><a href="tel:+420777123456" className="hover:text-primary-foreground transition-colors">+420 777 123 456</a></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} Écôle Family. Všechna práva vyhrazena.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Obchodní podmínky</Link>
            <Link href="#" className="hover:text-white transition-colors">Ochrana osobních údajů</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
