import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMMON_FAQS: FaqItem[] = [
  {
    question: "Proč je zkušební lekce placená?",
    answer: "Trvá plných 60 minut a jde o skutečnou lekci vedenou zkušeným lektorem. Není to jen 15minutová konzultace zdarma – odnesete si z ní reálný posun, plán a nová slovíčka."
  },
  {
    question: "Jsou lekce opravdu individuální?",
    answer: "Ano, všechny naše lekce probíhají výhradně ve formátu 1 na 1. Lektor se po celých 60 minut věnuje jen vám, vašemu tempu a cílům."
  },
  {
    question: "Jak rychle uvidím výsledky?",
    answer: "Záleží na intenzitě výuky a vaší samostatné práci, ale většina našich studentů cítí první znatelný rozdíl v jistotě mluvení po 4–6 lekcích."
  },
  {
    question: "Učíte i úplné začátečníky?",
    answer: "Ano, zcela bez problémů. S dospělými začátečníky máme bohaté zkušenosti. Začínáme od úplných základů, logicky a prakticky."
  },
  {
    question: "Můžu změnit lektora?",
    answer: "Samozřejmě. Pokud zjistíte, že vám styl lektora nesedí, stačí nám napsat a bez ptaní vám najdeme někoho jiného."
  },
  {
    question: "Co když mi nevyhovuje termín?",
    answer: "Lekce lze bezplatně zrušit nebo přesunout s předstihem 24 hodin."
  },
  {
    question: "Dostanu podporu i mimo lekci?",
    answer: "Ano, s lektorem jste v kontaktu přes chat (WhatsApp/Telegram). Můžete se ptát na slovíčka nebo sdílet své pokroky."
  },
  {
    question: "Jak dlouhá je lekce?",
    answer: "Naše standardní lekce trvá celých 60 minut, abychom měli dostatek času na konverzaci, zpětnou vazbu i vysvětlení nového."
  }
];

export default function FaqAccordion({ items = COMMON_FAQS }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`border-2 rounded-2xl overflow-hidden transition-all duration-300 ${
            openIndex === index ? "border-primary bg-primary/5" : "border-border bg-white hover:border-primary/30"
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/10"
          >
            <span className="font-semibold text-foreground text-lg pr-4">{item.question}</span>
            <ChevronDown 
              className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`} 
            />
          </button>
          
          <div 
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-6 pb-6 text-foreground/80 leading-relaxed">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
