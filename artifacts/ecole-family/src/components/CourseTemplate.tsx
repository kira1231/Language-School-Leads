import { Link } from "wouter";
import { getWhatsAppLink } from "@/config";
import LeadForm from "./LeadForm";
import PricingBlock from "./PricingBlock";
import TestimonialCard, { TESTIMONIALS, LANG_TESTIMONIALS } from "./TestimonialCard";
import FaqAccordion, { COMMON_FAQS } from "./FaqAccordion";
import LanguageQuiz, { QUIZ_DATA } from "./LanguageQuiz";
import { LanguageTeachersSection, LANG_TEACHERS } from "./LanguageTeachers";
import { WHO_FOR_DATA, BENEFITS_DATA } from "@/data/langData";
import { Clock, MessageSquare, Mic2, Gauge, User } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { motion } from "framer-motion";

interface CourseTemplateProps {
  lang: string;
  langGenitive: string;
  pageId: string;
  whatsappMessage: string;
  title: string;
  metaDesc: string;
  h1: string;
  intro: string;
}

const LANG_WORDS: Record<string, { word: string; x: number; y: number; delay: number; size: "sm" | "md" | "lg" }[]> = {
  anglictina: [
    { word: "Hello", x: 8, y: 15, delay: 0, size: "lg" },
    { word: "Fluency", x: 80, y: 20, delay: 0.4, size: "md" },
    { word: "Progress", x: 72, y: 70, delay: 0.8, size: "sm" },
    { word: "Speaking", x: 12, y: 72, delay: 1.2, size: "md" },
    { word: "Confidence", x: 45, y: 8, delay: 0.6, size: "sm" },
    { word: "Grammar", x: 88, y: 48, delay: 1.0, size: "sm" },
  ],
  francouzstina: [
    { word: "Bonjour", x: 7, y: 18, delay: 0, size: "lg" },
    { word: "Merci", x: 82, y: 15, delay: 0.4, size: "md" },
    { word: "Liberté", x: 75, y: 68, delay: 0.8, size: "sm" },
    { word: "Parler", x: 10, y: 70, delay: 1.2, size: "md" },
    { word: "Culture", x: 42, y: 10, delay: 0.6, size: "sm" },
    { word: "Élégance", x: 86, y: 50, delay: 1.0, size: "sm" },
  ],
  spanelstina: [
    { word: "¡Hola!", x: 7, y: 16, delay: 0, size: "lg" },
    { word: "Gracias", x: 80, y: 18, delay: 0.4, size: "md" },
    { word: "Cultura", x: 74, y: 70, delay: 0.8, size: "sm" },
    { word: "Hablar", x: 11, y: 72, delay: 1.2, size: "md" },
    { word: "Pasión", x: 44, y: 8, delay: 0.6, size: "sm" },
    { word: "¡Vamos!", x: 87, y: 46, delay: 1.0, size: "sm" },
  ],
  nemcina: [
    { word: "Guten Tag", x: 6, y: 18, delay: 0, size: "lg" },
    { word: "Danke", x: 82, y: 16, delay: 0.4, size: "md" },
    { word: "Sprache", x: 76, y: 68, delay: 0.8, size: "sm" },
    { word: "Lernen", x: 10, y: 70, delay: 1.2, size: "md" },
    { word: "Erfolg", x: 43, y: 9, delay: 0.6, size: "sm" },
    { word: "Präzision", x: 87, y: 48, delay: 1.0, size: "sm" },
  ],
  italstina: [
    { word: "Ciao!", x: 8, y: 16, delay: 0, size: "lg" },
    { word: "Grazie", x: 81, y: 18, delay: 0.4, size: "md" },
    { word: "Bellezza", x: 74, y: 70, delay: 0.8, size: "sm" },
    { word: "Parlare", x: 11, y: 72, delay: 1.2, size: "md" },
    { word: "Cultura", x: 44, y: 8, delay: 0.6, size: "sm" },
    { word: "Passione", x: 86, y: 48, delay: 1.0, size: "sm" },
  ],
};

const LANGUAGES = [
  { id: "anglictina",    label: "Angličtina",   flag: "🇬🇧" },
  { id: "francouzstina", label: "Francouzština", flag: "🇫🇷" },
  { id: "spanelstina",   label: "Španělština",  flag: "🇪🇸" },
  { id: "nemcina",       label: "Němčina",      flag: "🇩🇪" },
  { id: "italstina",     label: "Italština",    flag: "🇮🇹" },
];

const ADVANTAGES = [
  {
    icon: User,
    title: "Výuka 1 na 1",
    desc: "Lektor se věnuje výhradně vám. Žádné čekání na řadu, žádné přizpůsobování skupině.",
  },
  {
    icon: Clock,
    title: "Flexibilní rozvrh",
    desc: "Rezervujete hodiny podle sebe — ráno, večer, přes oběd, i o víkendu.",
  },
  {
    icon: MessageSquare,
    title: "Podpora mezi lekcemi",
    desc: "Máte otázku? Napište lektorovi. Odpovíme dřív, než stihnete zavřít prohlížeč.",
  },
  {
    icon: Mic2,
    title: "Zaměření na mluvení",
    desc: "Každá lekce je konverzace, ne přednáška. Mluvíte vy, lektor vás opravuje a vede.",
  },
  {
    icon: Gauge,
    title: "Vlastní tempo",
    desc: "Příliš rychle nebo příliš pomalu? Tempo nastavujeme přesně tak, jak potřebujete.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Ozveme se do 24 hodin",
    desc: "Hned po odeslání žádosti vám napíšeme nebo zavoláme — žádné čekání na odpověď týden.",
  },
  {
    step: "02",
    title: "Domluvíme termín a lektora",
    desc: "Vyberete čas, který vám sedí, a přiřadíme vám lektora, který se hodí přesně na váš cíl.",
  },
  {
    step: "03",
    title: "Proběhne zkušební lekce",
    desc: "55 minut věnovaných výhradně vám. Zjistíme, kde jste, co potřebujete, a jak postupovat.",
  },
  {
    step: "04",
    title: "Navrhneme další postup",
    desc: "Po lekci dostanete konkrétní plán, jak dál — bez závazku, bez nátlaku.",
  },
];

export default function CourseTemplate({
  lang,
  langGenitive,
  pageId,
  whatsappMessage,
  title,
  metaDesc,
  h1,
  intro,
}: CourseTemplateProps) {
  useSEO({ title, description: metaDesc });

  const whoFor = WHO_FOR_DATA[pageId] ?? [];
  const benefitsText = BENEFITS_DATA[pageId] ?? "";
  const testimonialIndices = LANG_TESTIMONIALS[pageId] ?? [];
  const pageTestimonials = testimonialIndices.map(idx => TESTIMONIALS[idx]).filter(Boolean);

  return (
    <div className="min-h-screen bg-background pt-24">

      {/* ── HERO ── */}
      <section className="bg-hero-gradient py-20 lg:py-32 relative overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-25 blur-[90px]"
            style={{ background: "radial-gradient(ellipse, hsl(293 85% 61%), transparent 70%)" }} />
          <div className="absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full opacity-20 blur-[100px]"
            style={{ background: "radial-gradient(ellipse, hsl(278 60% 46%), transparent 70%)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-[80px]"
            style={{ background: "radial-gradient(ellipse, hsl(293 85% 70%), transparent 70%)" }} />
          {/* Dot grid */}
          <div className="absolute inset-0 opacity-[0.035]"
            style={{ backgroundImage: "radial-gradient(hsl(278 60% 30%) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        </div>

        {/* Floating word chips */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block" aria-hidden="true">
          {(LANG_WORDS[pageId] ?? []).map((item, i) => (
            <motion.div
              key={i}
              className={[
                "absolute backdrop-blur-sm border border-primary/20 bg-white/70 text-primary font-semibold rounded-2xl shadow-md select-none",
                item.size === "lg" ? "text-xl px-5 py-2.5" :
                item.size === "md" ? "text-base px-4 py-2" :
                "text-sm px-3 py-1.5"
              ].join(" ")}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{
                opacity: [0, 0.85, 0.85, 0],
                y: [12, 0, -10, -22],
                scale: [0.9, 1, 1, 0.95],
              }}
              transition={{
                duration: 6,
                delay: item.delay,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              }}
            >
              {item.word}
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-primary/20 shadow-sm mb-6 text-sm font-semibold text-primary"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Individuální kurzy {langGenitive} online
            </motion.div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight">
              {h1}
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70 mb-10 leading-relaxed max-w-3xl mx-auto">
              {intro}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={getWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener"
                className="pill-button-whatsapp w-full sm:w-auto text-lg shadow-xl"
                data-cta="hero-whatsapp"
              >
                Rezervovat zkušební lekci
              </a>
              <a href="#formular" className="pill-button-outline w-full sm:w-auto text-lg backdrop-blur-sm bg-white/60">
                Mám dotaz
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PRO KOHO (WHO IT'S FOR) ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pro koho jsou kurzy {langGenitive} online vhodné?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tyhle lekce jsou jako stvořené pro vás, pokud…
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whoFor.map((seg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex gap-4 p-6 bg-secondary rounded-3xl hover:bg-primary/5 hover:border-primary/20 border border-transparent transition-all duration-300"
              >
                <div className="text-3xl shrink-0 mt-0.5">{seg.icon}</div>
                <div>
                  <h3 className="font-bold text-foreground mb-1 text-base">{seg.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{seg.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY 1-ON-1 ── */}
      <section className="py-24 bg-gradient-to-br from-primary/5 via-white to-secondary/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Proč individuální lekce fungují?</h2>
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">{benefitsText}</p>
              <ul className="space-y-4">
                {["Mluvíte od první lekce", "Žádné učebnice — jen praxe", "Tempo přesně podle vás"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">
                      {i + 1}
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl"
            >
              <div className="text-center mb-6">
                <div className="text-5xl font-extrabold text-primary mb-1">94 %</div>
                <p className="text-muted-foreground font-medium">studentů doporučuje naše kurzy</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["55 min", "výhradně pro vás"],
                  ["1:1", "lektor × student"],
                  ["24 hod", "reakce na poptávku"],
                  ["490 Kč", "první lekce"],
                ].map(([val, label], i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 text-center shadow-sm">
                    <div className="text-2xl font-extrabold text-primary">{val}</div>
                    <div className="text-xs text-muted-foreground mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TEACHERS ── */}
      {LANG_TEACHERS[pageId] && (
        <LanguageTeachersSection teachers={LANG_TEACHERS[pageId]} />
      )}

      {/* ── NAŠE VÝHODY ── */}
      <section className="py-24 bg-secondary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Naše výhody</h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Pět věcí, díky kterým výuka u nás funguje jinak než jinde.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVANTAGES.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-3xl p-7 shadow-card hover:shadow-hover transition-all duration-300 flex gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <PricingBlock />

      {/* ── JAK TO FUNGUJE ── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Jak to funguje po odeslání žádosti?</h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Jednoduché, transparentní, bez závazku.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 p-6 rounded-3xl border border-border/60 hover:border-primary/30 hover:bg-secondary/40 transition-all duration-300"
              >
                <div className="text-4xl font-extrabold text-primary/20 leading-none shrink-0 w-12 text-center">
                  {step}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2 text-lg">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href={getWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener"
              className="pill-button-whatsapp inline-flex text-lg"
              data-cta="how-it-works-whatsapp"
            >
              Chci zkušební lekci
            </a>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      {pageTestimonials.length > 0 && (
        <section className="py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} className="text-center mb-14"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Co říkají naši studenti</h2>
              <p className="text-lg text-muted-foreground">Skuteční lidé, skutečné výsledky.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pageTestimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <TestimonialCard testimonial={t} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── LANGUAGE QUIZ ── */}
      {QUIZ_DATA[pageId as keyof typeof QUIZ_DATA] && (
        <LanguageQuiz
          lang={QUIZ_DATA[pageId as keyof typeof QUIZ_DATA].lang}
          langEmoji={QUIZ_DATA[pageId as keyof typeof QUIZ_DATA].langEmoji}
          questions={QUIZ_DATA[pageId as keyof typeof QUIZ_DATA].questions}
          whatsappMessage={whatsappMessage}
        />
      )}

      {/* ── FAQ & FORM ── */}
      <section className="py-24 bg-white" id="formular">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Časté dotazy</h2>
              <FaqAccordion items={COMMON_FAQS.slice(0, 5)} />
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-white p-8 md:p-10 rounded-[2.5rem] border border-border">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold mb-4">Začněte s {langGenitive}</h2>
                <p className="text-muted-foreground">Odpovídáme obratem a nezávazně poradíme, jak začít.</p>
              </div>
              <LeadForm language={lang} page={pageId} />
            </div>
          </div>
        </div>
      </section>

      {/* ── OTHER LANGUAGES ── */}
      <section className="py-16 bg-background border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-8">Zajímají vás i jiné jazyky?</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {LANGUAGES.filter(l => l.id !== pageId).map(l => (
              <Link
                key={l.id}
                href={`/${l.id}`}
                className="px-6 py-3 rounded-xl border border-border hover:border-primary hover:bg-secondary transition-all font-medium flex items-center gap-2 text-foreground"
              >
                <span className="text-xl">{l.flag}</span>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
