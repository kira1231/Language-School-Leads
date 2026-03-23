import { getWhatsAppLink, WA_MESSAGES } from "@/config";
import { Check } from "lucide-react";

export default function PricingBlock() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Ceník</h2>
          <p className="text-lg text-muted-foreground">
            Zkušební lekce je placená, protože jde o plnohodnotnou 60minutovou lekci, ne jen krátkou konzultaci zdarma. Skutečný posun vyžaduje čas a pozornost.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Zkušební lekce */}
          <div className="glass-panel p-8 rounded-3xl relative flex flex-col h-full hover:shadow-hover transition-all duration-300 hover:-translate-y-1">
            <div className="absolute -top-4 inset-x-0 flex justify-center">
              <span className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                Začněte zde
              </span>
            </div>
            <h3 className="text-xl font-bold text-center mt-2">Zkušební lekce</h3>
            <div className="my-6 text-center">
              <span className="text-4xl font-extrabold">490 Kč</span>
              <span className="text-muted-foreground"> / 60 min</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-muted-foreground"><Check className="w-5 h-5 text-primary shrink-0" /> Plnohodnotná lekce</li>
              <li className="flex items-start gap-3 text-muted-foreground"><Check className="w-5 h-5 text-primary shrink-0" /> Zhodnocení úrovně</li>
              <li className="flex items-start gap-3 text-muted-foreground"><Check className="w-5 h-5 text-primary shrink-0" /> Nastavení cílů</li>
            </ul>
            <a href={getWhatsAppLink(WA_MESSAGES.general)} data-cta="pricing-trial" target="_blank" rel="noopener" className="pill-button-outline w-full justify-center">
              Zarezervovat
            </a>
          </div>

          {/* Balíček 12 lekcí - Nejoblíbenější */}
          <div className="bg-gradient-to-b from-[#f3efff] to-white border-2 border-primary/20 p-8 md:p-10 rounded-[2.5rem] relative flex flex-col h-full shadow-xl md:scale-105 z-10 hover:shadow-2xl transition-all duration-300">
            <div className="absolute -top-4 inset-x-0 flex justify-center">
              <span className="bg-gradient-to-r from-primary to-accent-foreground text-white text-xs font-bold px-5 py-2 rounded-full uppercase tracking-wider shadow-md">
                Nejoblíbenější
              </span>
            </div>
            <h3 className="text-2xl font-bold text-center text-primary mt-2">Balíček 12 lekcí</h3>
            <div className="my-6 text-center">
              <span className="text-5xl font-extrabold text-foreground">6 390 Kč</span>
            </div>
            <p className="text-center font-medium text-primary mb-6 bg-primary/5 py-2 rounded-full">
              Pouze 533 Kč / lekce
            </p>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 font-medium"><Check className="w-5 h-5 text-primary shrink-0" /> Výrazný pokrok v plynnosti</li>
              <li className="flex items-start gap-3 font-medium"><Check className="w-5 h-5 text-primary shrink-0" /> Průběžná zpětná vazba</li>
              <li className="flex items-start gap-3 font-medium"><Check className="w-5 h-5 text-primary shrink-0" /> Podpora přes chat kdykoliv</li>
              <li className="flex items-start gap-3 font-medium"><Check className="w-5 h-5 text-primary shrink-0" /> Neomezená platnost</li>
            </ul>
            <a href={getWhatsAppLink(WA_MESSAGES.general)} data-cta="pricing-12" target="_blank" rel="noopener" className="pill-button-primary w-full justify-center text-lg">
              Napsat na WhatsApp
            </a>
          </div>

          {/* Balíček 8 lekcí */}
          <div className="glass-panel p-8 rounded-3xl relative flex flex-col h-full hover:shadow-hover transition-all duration-300 hover:-translate-y-1">
            <h3 className="text-xl font-bold text-center mt-2">Balíček 8 lekcí</h3>
            <div className="my-6 text-center">
              <span className="text-4xl font-extrabold">4 390 Kč</span>
            </div>
            <p className="text-center font-medium text-muted-foreground mb-6">
              549 Kč / lekce
            </p>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-muted-foreground"><Check className="w-5 h-5 text-primary shrink-0" /> Udržení pravidelnosti</li>
              <li className="flex items-start gap-3 text-muted-foreground"><Check className="w-5 h-5 text-primary shrink-0" /> Oživení gramatiky</li>
              <li className="flex items-start gap-3 text-muted-foreground"><Check className="w-5 h-5 text-primary shrink-0" /> Ideální pro mírně pokročilé</li>
            </ul>
            <a href={getWhatsAppLink(WA_MESSAGES.general)} data-cta="pricing-8" target="_blank" rel="noopener" className="pill-button-outline w-full justify-center">
              Napsat na WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
