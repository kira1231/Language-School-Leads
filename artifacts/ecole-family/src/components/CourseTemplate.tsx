import { Link } from "wouter";
import { getWhatsAppLink } from "@/config";
import LeadForm from "./LeadForm";
import PricingBlock from "./PricingBlock";
import TestimonialCard, { TESTIMONIALS, LANG_TESTIMONIALS } from "./TestimonialCard";
import FaqAccordion, { COMMON_FAQS } from "./FaqAccordion";
import LanguageQuiz, { QUIZ_DATA } from "./LanguageQuiz";
import { LanguageTeachersSection, LANG_TEACHERS } from "./LanguageTeachers";
import { WHO_FOR_DATA, BENEFITS_DATA } from "@/data/langData";
import { Clock, MessageSquare, Mic2, Gauge, User, TrendingUp, CheckCircle2 } from "lucide-react";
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
  {
    icon: TrendingUp,
    title: "Měřitelný pokrok",
    desc: "Každá lekce vás posouvá dál. Pravidelně vyhodnocujeme vaše zlepšení, abyste vždy viděli reálné výsledky své investice do vzdělání.",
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
      <section className="bg-hero-gradient pt-24 pb-28 lg:pt-32 lg:pb-36 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full opacity-25 blur-[100px]"
            style={{ background: "radial-gradient(ellipse, hsl(293 85% 61%), transparent 70%)" }} />
          <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full opacity-20 blur-[110px]"
            style={{ background: "radial-gradient(ellipse, hsl(278 60% 46%), transparent 70%)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full opacity-10 blur-[80px]"
            style={{ background: "radial-gradient(ellipse, hsl(280 80% 70%), transparent 70%)" }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-primary/20 shadow-sm mb-8 text-sm font-semibold text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Individuální kurzy {langGenitive} online
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
          >
            {(() => {
              const parts = h1.split(" – ");
              return parts.length === 2 ? (
                <>
                  {parts[0]}<br />
                  <span className="text-gradient">{parts[1]}</span>
                </>
              ) : (
                h1
              );
            })()}
          </motion.h1>

          {/* Intro */}
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            {intro}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10"
          >
            <a
              href={getWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener"
              className="pill-button-whatsapp w-full sm:w-auto text-lg px-10 py-4"
              data-cta="hero-whatsapp"
            >
              Rezervovat zkušební lekci
            </a>
            <a href="#formular" className="pill-button-outline w-full sm:w-auto text-lg px-10 py-4">
              Mám dotaz
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap justify-center gap-5 md:gap-8 text-sm font-medium text-foreground/60"
          >
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> 55 minut 1 na 1</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> Flexibilní rozvrh</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> Podpora v chatu</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> Online odkudkoliv</span>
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
              Šest věcí, díky kterým výuka u nás funguje jinak než jinde.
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
