import { Star } from "lucide-react";

export interface Testimonial {
  name: string;
  location: string;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  // 0
  {
    name: "Petra K.",
    location: "Praha",
    text: "Učila jsem se francouzsky 3 roky ve škole a pořád jsem se bála promluvit. Po 5 lekcích s Claire jsem v Paříži bez problémů zvládla celý víkend. Tohle funguje."
  },
  // 1
  {
    name: "Ondřej M.",
    location: "Brno",
    text: "Potřeboval jsem angličtinu na pracovní pohovor. Zaměřili jsme se na konkrétní situace, trénovali otázky a pohovor jsem dostal. Vysoce profesionální přístup."
  },
  // 2
  {
    name: "Jana S.",
    location: "Ostrava",
    text: "Mám dvě děti a pracuji na plný úvazek. Flexibilní hodiny jsou pro mě naprosto klíčové. I přes málo času jsem za 3 měsíce udělala obrovský pokrok v němčině."
  },
  // 3
  {
    name: "Radek P.",
    location: "Praha",
    text: "Stěhuji se do Barcelony. Španělštinu jsem neznal, ale po 3 měsících intenzivních lekcí si bez stresu rozumím se sousedy i prodavači v obchodech."
  },
  // 4
  {
    name: "Lucie V.",
    location: "Liberec",
    text: "Lektor na mě nikdy nespěchal. Opakovali jsme věci přesně dokud mi opravdu nedošly. Takový trpělivý přístup ve skupinovém kurzu prostě nezažijete."
  },
  // 5
  {
    name: "Martin B.",
    location: "Plzeň",
    text: "Italštinu jsem vždy chtěl umět, ale myslel jsem, že je to jen sen. Teď po půl roce s přehledem přečtu menu, pobavím se s číšníky, a hlavně mě to neskutečně baví."
  },
  // 6 — EN: business/career
  {
    name: "Tomáš H.",
    location: "Praha",
    text: "Dva roky jsem se vyhýbal anglickým schůzkám, protože jsem se styděl. Po třech měsících tu ostych prostě přestal existovat. Kolegové z Londýna mě chválí za jistotu projevu."
  },
  // 7 — EN: travel confidence
  {
    name: "Karolína D.",
    location: "Olomouc",
    text: "Vždy jsem na dovolené mlčela a nechala mluvit přítele. Loni jsem poprvé v Londýně sama zařídila hotel, výlet i večeři. Malý krok, obrovský pocit."
  },
  // 8 — EN: UK relocation
  {
    name: "Michal F.",
    location: "Praha → Manchester",
    text: "Přestěhoval jsem se do Manchesteru a první týdny byly šok. Tři měsíce online angličtiny a najednou jsem rozuměl šéfovi, sousedům i hospodskému. Klíčové bylo mluvení od první lekce."
  },
  // 9 — EN: IELTS exam
  {
    name: "Barbora K.",
    location: "Brno",
    text: "Připravovala jsem se na IELTS samostatně půl roku bez výsledků. Dva měsíce s lektorem a dostala jsem 7.5. Zpětná vazba v reálném čase je k nezaplacení."
  },
  // 10 — FR: Paris trip
  {
    name: "Veronika P.",
    location: "České Budějovice",
    text: "Jela jsem do Paříže s pocitem, že neumím nic. Vrátila jsem se s tím, že jsem si objednala jídlo, zeptala se na cestu a dokonce si povídala s majitelkou kavárny. Claire je úžasná."
  },
  // 11 — FR: relocation Lyon
  {
    name: "Filip N.",
    location: "Liberec → Lyon",
    text: "Stěhování do Lyonu bez francouzštiny byl šílený nápad. Ale za čtyři měsíce online lekcí jsem se dostal na úroveň, kde zvládám práci, úřady i nákupy. Neuvěřitelný progres."
  },
  // 12 — FR: culture and film
  {
    name: "Zuzana M.",
    location: "Praha",
    text: "Miluji francouzské filmy, ale titulky mě trochu rušily. Teď je nepotřebuji. A co víc — začínám chápat humor a nuance, které v překladu nikdy nebyly."
  },
  // 13 — FR: international career
  {
    name: "David K.",
    location: "Brno",
    text: "Pracuji v mezinárodní firmě a francouzsky mluvící klienti pro mě byli vždy stres. Teď je jejich zpětná vazba, že mluví s někým, kdo to myslí vážně. To hodně změnilo."
  },
  // 14 — ES: Spain trip
  {
    name: "Alena T.",
    location: "Praha",
    text: "Loni jsem na Mallorce seděla v baru a tři hodiny si povídala s místními. Před rokem bych to nepodepsala ani za nic. Španělština mě změnila."
  },
  // 15 — ES: natural speaking
  {
    name: "Pavel S.",
    location: "Hradec Králové",
    text: "Španělsky jsem uměl gramatiku perfektně, ale mluvení bylo katastrofa. Po dvou měsících s Isabelou jsem začal myslet španělsky, ne překládat. Rozdíl je obrovský."
  },
  // 16 — ES: Latin America / Mexico
  {
    name: "Markéta B.",
    location: "Praha → Mexiko",
    text: "Cestovala jsem tři měsíce po Mexiku a Kolumbii. Díky lekcím s Carlosem jsem rozuměla každému dialektu a všude se cítila vítána. Španělština je klíč k celému kontinentu."
  },
  // 17 — DE: Vienna relocation
  {
    name: "Roman Z.",
    location: "Plzeň → Vídeň",
    text: "Přestěhování do Vídně bylo životní rozhodnutí. Němčina ze školy nestačila na nic. Tři měsíce s Hansou a zvládám pracovní e-maily, úřady i večírky s kolegy."
  },
  // 18 — DE: work in Germany
  {
    name: "Kristýna V.",
    location: "Olomouc",
    text: "Dostala jsem nabídku z Mnichova a jediná překážka byla němčina. Čtyři měsíce s Lucasem — přijala jsem nabídku a nástup proběhl v pohodě. Nepřeháním, změnilo to život."
  },
  // 19 — DE: grammar clarity
  {
    name: "Jakub M.",
    location: "Brno",
    text: "Pád, předložky, slovosled — to mě vždy děsilo. Lektor mi ukázal logiku za tím vším a najednou to dávalo smysl. Němčina je systematická, ne záhadná. Stačí správné vysvětlení."
  },
  // 20 — IT: Italian vacation
  {
    name: "Eva J.",
    location: "Zlín",
    text: "Dva týdny v Toskánsku a poprvé jsem se necítila jako turista. Mluvila jsem s místními v tržnici, ptala se na recepty a zkoušela víno přímo u výrobce. Italština to umožnila."
  },
  // 21 — IT: food and culture
  {
    name: "Šimon K.",
    location: "Praha",
    text: "Sleduji italské kuchařské pořady a předtím jsem chápal jen gesta. Teď rozumím komentářům, vtipům i filozofii za jídlem. Giulia mě naučila víc než jen slovíčka."
  },
  // 22 — IT: lifestyle / living the language
  {
    name: "Tereza L.",
    location: "Ostrava",
    text: "Italštinu jsem začala studovat jen tak, pro radost. Rok poté jezdím do Říma dvakrát ročně, mám tam přátele a uvažuji o přestěhování. Jazyk opravdu otevírá dveře."
  },
];

export const LANG_TESTIMONIALS: Record<string, number[]> = {
  anglictina:    [1, 4, 6, 7, 8, 9],
  francouzstina: [0, 10, 11, 12, 13, 4],
  spanelstina:   [3, 14, 15, 16, 2, 5],
  nemcina:       [2, 17, 18, 19, 1, 4],
  italstina:     [5, 20, 21, 22, 0, 3],
};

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
