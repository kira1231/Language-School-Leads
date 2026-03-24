import { motion } from "framer-motion";
import { Star } from "lucide-react";

export interface Teacher {
  photo: string;
  name: string;
  spec: string;
  langs: string;
  level: string;
  quote: string;
}

interface LanguageTeachersProps {
  teachers: Teacher[];
}

export function LanguageTeachersSection({ teachers }: LanguageTeachersProps) {
  return (
    <section className="py-24 bg-white border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Naši lektoři</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Pracujete s lektory, kteří tohle nemakají jen jako vedlejšák.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teachers.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-3xl flex gap-5 hover:shadow-hover transition-all duration-300 border border-border/60 hover:border-primary/20"
            >
              <div className="shrink-0">
                <img
                  src={t.photo.startsWith("http") ? t.photo : `${import.meta.env.BASE_URL}${t.photo}`}
                  alt={t.name}
                  className="w-20 h-20 rounded-2xl object-cover shadow-md"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-lg font-bold leading-tight">{t.name}</h4>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1,2,3,4,5].map(j => (
                      <Star key={j} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full">
                    {t.spec}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 bg-secondary text-secondary-foreground rounded-full">
                    {t.level}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm italic leading-relaxed">"{t.quote}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const U = (id: string) => `https://images.unsplash.com/${id}?w=400&h=400&fit=crop&crop=face`;

export const LANG_TEACHERS: Record<string, Teacher[]> = {
  anglictina: [
    {
      photo: "images/teacher-anna-novakova.png",
      name: "Anna Nováková",
      spec: "Každodenní komunikace",
      langs: "Lektorka (CZ)",
      level: "C1",
      quote: "Pomáhá studentům mluvit přirozeně v každodenních situacích. Zaměřuje se na praktickou komunikaci a jistotu při mluvení.",
    },
    {
      photo: U("photo-1527980965255-d3b416303d12"),
      name: "Michael Brown",
      spec: "Business English",
      langs: "Rodilý mluvčí (UK)",
      level: "Nativní C2",
      quote: "Specialista na business English a pracovní komunikaci. Pomůže vám připravit se na pohovory i práci v mezinárodním prostředí.",
    },
    {
      photo: U("photo-1529626455594-4ff0802cfb7e"),
      name: "Barbora Horáčková",
      spec: "Gramatika & návrat k angličtině",
      langs: "Lektorka (CZ)",
      level: "C2",
      quote: "Pomáhá studentům, kteří se vracejí k angličtině po delší pauze. Gramatiku vysvětluje jednoduše a srozumitelně.",
    },
    {
      photo: "images/teacher-tomas-kral.png",
      name: "Tomáš Král",
      spec: "Konverzace & odvaha mluvit",
      langs: "Lektor (CZ)",
      level: "C1",
      quote: "Zaměřuje se na konverzaci a odbourání strachu z mluvení. Lekce jsou praktické a přátelské.",
    },
  ],
  francouzstina: [
    {
      photo: U("photo-1494790108377-be9c29b29330"),
      name: "Lucie Martinová",
      spec: "Každodenní komunikace",
      langs: "Lektorka (CZ)",
      level: "C2",
      quote: "Pomáhá studentům zvládnout každodenní komunikaci ve francouzštině. Ideální pro cestování i život ve Francii.",
    },
    {
      photo: "images/teacher-pierre-dubois.png",
      name: "Pierre Dubois",
      spec: "Konverzace & francouzská kultura",
      langs: "Rodilý mluvčí (FR)",
      level: "Nativní C2",
      quote: "Zaměřuje se na konverzaci a francouzskou kulturu. Pomůže vám mluvit přirozeně a sebevědomě.",
    },
    {
      photo: "images/teacher-katerina-markova.png",
      name: "Kateřina Marková",
      spec: "Francouzština pro začátečníky",
      langs: "Lektorka (CZ)",
      level: "B2",
      quote: "Skvělá volba pro ty, kteří začínají od nuly. Výuka je strukturovaná, přátelská a zaměřená na rychlé výsledky.",
    },
    {
      photo: "images/teacher-jan-cerny.png",
      name: "Jan Černý",
      spec: "Gramatika & logika jazyka",
      langs: "Lektor (CZ)",
      level: "C1",
      quote: "Vysvětluje jazyk logicky a srozumitelně. Skvělý pro začátečníky i mírně pokročilé.",
    },
  ],
  spanelstina: [
    {
      photo: U("photo-1524504388940-b1c1722653e1"),
      name: "Martina Veselá",
      spec: "Cestování & každodenní situace",
      langs: "Lektorka (CZ)",
      level: "C1",
      quote: "Učí španělštinu pro cestování a každodenní situace. Lekce jsou lehké a zaměřené na mluvení.",
    },
    {
      photo: U("photo-1500648767791-00dcc994a43e"),
      name: "Carlos García",
      spec: "Plynulost & přirozená komunikace",
      langs: "Rodilý mluvčí (ES)",
      level: "Nativní C2",
      quote: "Pomáhá studentům rozvíjet plynulost a přirozenou komunikaci. Zaměřuje se na praktický jazyk.",
    },
    {
      photo: U("photo-1520813792240-56fc4a3765a7"),
      name: "Věra Procházková",
      spec: "Španělština pro začátečníky",
      langs: "Lektorka (CZ)",
      level: "B2",
      quote: "Ideální pro studenty, kteří chtějí získat pevné základy španělštiny. Vysvětluje jednoduše a přehledně.",
    },
    {
      photo: U("photo-1539571696357-5a69c17a67c6"),
      name: "Petr Dvořák",
      spec: "Jistota při mluvení",
      langs: "Lektor (CZ)",
      level: "C2",
      quote: "Pomáhá studentům získat jistotu při mluvení. Lekce jsou dynamické a praktické.",
    },
  ],
  nemcina: [
    {
      photo: U("photo-1508214751196-bcfd4ca60f91"),
      name: "Veronika Novotná",
      spec: "Němčina pro práci & život v DE",
      langs: "Lektorka (CZ)",
      level: "C2",
      quote: "Specialistka na němčinu pro práci a život v Německu. Pomůže vám pochopit strukturu jazyka.",
    },
    {
      photo: U("photo-1522075469751-3a6694fb2f61"),
      name: "Hans Müller",
      spec: "Pracovní komunikace",
      langs: "Rodilý mluvčí (DE)",
      level: "Nativní",
      quote: "Zaměřuje se na komunikaci v pracovním prostředí a reálné situace.",
    },
    {
      photo: U("photo-1519345182560-3f2917c472ef"),
      name: "Jakub Procházka",
      spec: "Konverzace & jistota",
      langs: "Lektor (CZ)",
      level: "C1",
      quote: "Pomáhá studentům rozmluvit se a získat jistotu při komunikaci.",
    },
    {
      photo: U("photo-1506794778202-cad84cf45f1d"),
      name: "František Šimánek",
      spec: "Gramatika & pevné základy",
      langs: "Lektor (CZ)",
      level: "C1",
      quote: "Zaměřuje se na praktickou konverzaci a běžné situace v německy mluvících zemích. Lekce jsou konkrétní a efektivní.",
    },
  ],
  italstina: [
    {
      photo: U("photo-1502685104226-ee32379fefbe"),
      name: "Eva Svobodová",
      spec: "Cestování & radost z jazyka",
      langs: "Lektorka (CZ)",
      level: "C2",
      quote: "Učí italštinu pro cestování a radost. Lekce jsou přirozené a zaměřené na mluvení.",
    },
    {
      photo: U("photo-1521119989659-a83eee488004"),
      name: "Marco Rossi",
      spec: "Plynulá komunikace",
      langs: "Rodilý mluvčí (IT)",
      level: "Nativní C2",
      quote: "Pomáhá studentům mluvit plynule a sebevědomě v běžných situacích.",
    },
    {
      photo: U("photo-1517365830460-955ce3ccd263"),
      name: "Lucie Fišerová",
      spec: "Italština pro začátečníky",
      langs: "Lektorka (CZ)",
      level: "B2",
      quote: "Pomáhá studentům zvládnout základy italštiny v přátelském prostředí. Ideální pro ty, kteří začínají od nuly.",
    },
    {
      photo: U("photo-1472099645785-5658abf4ff4e"),
      name: "Lukáš Beneš",
      spec: "Konverzace & praktické použití",
      langs: "Lektor (CZ)",
      level: "C1",
      quote: "Zaměřuje se na konverzaci a praktické použití jazyka.",
    },
  ],
};
