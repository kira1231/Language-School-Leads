import { Star } from "lucide-react";

export interface Testimonial {
  name: string;
  location: string;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Petra K.",
    location: "Praha",
    text: "Učila jsem se francouzsky 3 roky ve škole a pořád jsem se bála promluvit. Po 5 lekcích s Karolínou jsem v Paříži bez problémů zvládla celý víkend. Tohle funguje."
  },
  {
    name: "Ondřej M.",
    location: "Brno",
    text: "Potřeboval jsem angličtinu na pracovní pohovor. Zaměřili jsme se na konkrétní situace, trénovali otázky a pohovor jsem dostal. Vysoce profesionální přístup."
  },
  {
    name: "Jana S.",
    location: "Ostrava",
    text: "Mám dvě děti a pracuji na plný úvazek. Flexibilní hodiny jsou pro mě naprosto klíčové. I přes málo času jsem za 3 měsíce udělala obrovský pokrok v němčině."
  },
  {
    name: "Radek P.",
    location: "Praha",
    text: "Stěhuji se do Barcelony. Španělštinu jsem neznal, ale po 3 měsících intenzivních lekcí si bez stresu rozumím se sousedy i prodavači v obchodech."
  },
  {
    name: "Lucie V.",
    location: "Liberec",
    text: "Lektorka na mě nikdy nespěchala. Opakovaly jsme věci přesně dokud mi opravdu nedošly. Takový trpělivý přístup ve skupinovém kurzu prostě nezažijete."
  },
  {
    name: "Martin B.",
    location: "Plzeň",
    text: "Italštinu jsem vždy chtěl umět, ale myslel jsem, že je to jen sen. Teď po půl roce s přehledem přečtu menu, pobavím se s číšníky, a hlavně mě to neskutečně baví."
  }
];

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-border/60 shadow-card hover:shadow-hover transition-all duration-300 flex flex-col">
      <div className="flex gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
        ))}
      </div>
      <p className="text-foreground/80 italic mb-6 flex-grow leading-relaxed">
        "{testimonial.text}"
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-secondary text-primary font-bold flex items-center justify-center">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-sm text-foreground">{testimonial.name}</h4>
          <p className="text-xs text-muted-foreground">{testimonial.location}</p>
        </div>
      </div>
    </div>
  );
}
