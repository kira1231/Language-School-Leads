import { motion } from "framer-motion";
import { Star } from "lucide-react";

export interface Teacher {
  photo: string;
  name: string;
  spec: string;
  langs: string;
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
                  src={`${import.meta.env.BASE_URL}${t.photo}`}
                  alt={t.name}
                  className="w-20 h-20 rounded-2xl object-cover shadow-md"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-lg font-bold leading-tight">{t.name}</h4>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1,2,3,4,5].map(j => (
                      <Star key={j} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-primary/10 text-primary rounded-full">{t.spec}</span>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full">{t.langs}</span>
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

export const LANG_TEACHERS: Record<string, Teacher[]> = {
  anglictina: [
    {
      photo: "images/teacher-en-sophie.png",
      name: "Anna Nováková",
      spec: "Každodenní komunikace",
      langs: "Lektorka (CZ)",
      quote: "Pomáhá studentům mluvit přirozeně v každodenních situacích. Zaměřuje se na praktickou komunikaci a jistotu při mluvení.",
    },
    {
      photo: "images/teacher-en-james.png",
      name: "Michael Brown",
      spec: "Business English",
      langs: "Rodilý mluvčí (UK)",
      quote: "Specialista na business English a pracovní komunikaci. Pomůže vám připravit se na pohovory i práci v mezinárodním prostředí.",
    },
    {
      photo: "images/teacher-elena.png",
      name: "Olha Ivanenko",
      spec: "Gramatika & návrat k angličtině",
      langs: "Lektorka (UA)",
      quote: "Vysvětluje gramatiku jednoduše a srozumitelně. Ideální pro návrat k angličtině po delší pauze.",
    },
    {
      photo: "images/teacher-tomas.png",
      name: "Tomáš Král",
      spec: "Konverzace & odvaha mluvit",
      langs: "Lektor (CZ)",
      quote: "Zaměřuje se na konverzaci a odbourání strachu z mluvení. Lekce jsou praktické a přátelské.",
    },
  ],
  francouzstina: [
    {
      photo: "images/teacher-fr-claire.png",
      name: "Lucie Martinová",
      spec: "Každodenní komunikace",
      langs: "Lektorka (CZ)",
      quote: "Pomáhá studentům zvládnout každodenní komunikaci ve francouzštině. Ideální pro cestování i život ve Francii.",
    },
    {
      photo: "images/teacher-fr-antoine.png",
      name: "Pierre Dubois",
      spec: "Konverzace & francouzská kultura",
      langs: "Rodilý mluvčí (FR)",
      quote: "Zaměřuje se na konverzaci a francouzskou kulturu. Pomůže vám mluvit přirozeně a sebevědomě.",
    },
    {
      photo: "images/teacher-karolina.png",
      name: "Iryna Bondarenko",
      spec: "Příprava na frankofonní prostředí",
      langs: "Lektorka (UA)",
      quote: "Pomáhá připravit se na stěhování do frankofonního prostředí a běžnou komunikaci.",
    },
    {
      photo: "images/teacher-marek.png",
      name: "Jan Černý",
      spec: "Začátečníci & logika jazyka",
      langs: "Lektor (CZ)",
      quote: "Vysvětluje jazyk logicky a srozumitelně. Skvělý pro začátečníky i mírně pokročilé.",
    },
  ],
  spanelstina: [
    {
      photo: "images/teacher-es-isabella.png",
      name: "Martina Veselá",
      spec: "Cestování & každodenní situace",
      langs: "Lektorka (CZ)",
      quote: "Učí španělštinu pro cestování a každodenní situace. Lekce jsou lehké a zaměřené na mluvení.",
    },
    {
      photo: "images/teacher-es-carlos.png",
      name: "Carlos García",
      spec: "Plynulost & přirozená komunikace",
      langs: "Rodilý mluvčí (ES)",
      quote: "Pomáhá studentům rozvíjet plynulost a přirozenou komunikaci. Zaměřuje se na praktický jazyk.",
    },
    {
      photo: "images/teacher-elena.png",
      name: "Yulia Koval",
      spec: "Španělština pro začátečníky",
      langs: "Lektorka (UA)",
      quote: "Vysvětluje jazyk jednoduše a přehledně. Ideální pro začátečníky.",
    },
    {
      photo: "images/teacher-tomas.png",
      name: "Petr Dvořák",
      spec: "Jistota při mluvení",
      langs: "Lektor (CZ)",
      quote: "Pomáhá studentům získat jistotu při mluvení. Lekce jsou dynamické a praktické.",
    },
  ],
  nemcina: [
    {
      photo: "images/teacher-de-hannah.png",
      name: "Veronika Novotná",
      spec: "Němčina pro práci & život v DE",
      langs: "Lektorka (CZ)",
      quote: "Specialistka na němčinu pro práci a život v Německu. Pomůže vám pochopit strukturu jazyka.",
    },
    {
      photo: "images/teacher-de-lukas.png",
      name: "Hans Müller",
      spec: "Pracovní komunikace",
      langs: "Rodilý mluvčí (DE)",
      quote: "Zaměřuje se na komunikaci v pracovním prostředí a reálné situace.",
    },
    {
      photo: "images/teacher-marek.png",
      name: "Oleksandr Boyko",
      spec: "Gramatika & pevné základy",
      langs: "Lektor (UA)",
      quote: "Vysvětluje gramatiku systematicky a jasně. Ideální pro pevné základy.",
    },
    {
      photo: "images/teacher-tomas.png",
      name: "Jakub Procházka",
      spec: "Konverzace & jistota",
      langs: "Lektor (CZ)",
      quote: "Pomáhá studentům rozmluvit se a získat jistotu při komunikaci.",
    },
  ],
  italstina: [
    {
      photo: "images/teacher-it-giulia.png",
      name: "Eva Svobodová",
      spec: "Cestování & radost z jazyka",
      langs: "Lektorka (CZ)",
      quote: "Učí italštinu pro cestování a radost. Lekce jsou přirozené a zaměřené na mluvení.",
    },
    {
      photo: "images/teacher-it-marco.png",
      name: "Marco Rossi",
      spec: "Plynulá komunikace",
      langs: "Rodilý mluvčí (IT)",
      quote: "Pomáhá studentům mluvit plynule a sebevědomě v běžných situacích.",
    },
    {
      photo: "images/teacher-karolina.png",
      name: "Anastasiia Melnyk",
      spec: "Italština pro začátečníky",
      langs: "Lektorka (UA)",
      quote: "Vysvětluje jazyk jednoduše a přehledně. Ideální pro začátečníky.",
    },
    {
      photo: "images/teacher-marek.png",
      name: "Lukáš Beneš",
      spec: "Konverzace & praktické použití",
      langs: "Lektor (CZ)",
      quote: "Zaměřuje se na konverzaci a praktické použití jazyka.",
    },
  ],
};
