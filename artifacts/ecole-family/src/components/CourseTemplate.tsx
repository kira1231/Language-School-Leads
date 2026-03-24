import { Link } from "wouter";
import { getWhatsAppLink } from "@/config";
import LeadForm from "./LeadForm";
import PricingBlock from "./PricingBlock";
import TestimonialCard, { TESTIMONIALS } from "./TestimonialCard";
import FaqAccordion, { COMMON_FAQS } from "./FaqAccordion";
import LanguageQuiz, { QUIZ_DATA } from "./LanguageQuiz";
import { LanguageTeachersSection, LANG_TEACHERS } from "./LanguageTeachers";
import { CheckCircle2, ArrowRight } from "lucide-react";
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
  whoForItems: string[];
  whyItems?: string;
  testimonialIndices: number[];
}

const LANGUAGES = [
  { id: "anglictina", label: "Angličtina", flag: "🇬🇧" },
  { id: "francouzstina", label: "Francouzština", flag: "🇫🇷" },
  { id: "spanelstina", label: "Španělština", flag: "🇪🇸" },
  { id: "nemcina", label: "Němčina", flag: "🇩🇪" },
  { id: "italstina", label: "Italština", flag: "🇮🇹" },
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
  whoForItems,
  whyItems,
  testimonialIndices
}: CourseTemplateProps) {
  useSEO({ title, description: metaDesc });

  const pageTestimonials = testimonialIndices.map(idx => TESTIMONIALS[idx]);

  return (
    <div className="min-h-screen bg-background pt-24">
      {/* HERO */}
      <section className="bg-hero-gradient py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-sm mb-6 text-sm font-semibold text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Individuální kurzy {langGenitive} online
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight">
              {h1}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto">
              {intro}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href={getWhatsAppLink(whatsappMessage)} 
                target="_blank" 
                rel="noopener"
                className="pill-button-whatsapp w-full sm:w-auto text-lg"
              >
                Rezervovat zkušební lekci
              </a>
              <a 
                href="#formular" 
                className="pill-button-outline w-full sm:w-auto text-lg"
              >
                Mám dotaz
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHO IT'S FOR & WHY */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Pro koho je {lang} vhodná?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {whoForItems.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-secondary rounded-2xl">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <span className="font-medium text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-panel p-8 md:p-10 rounded-3xl bg-gradient-to-br from-white to-secondary/50">
              <h2 className="text-3xl font-bold mb-6">Proč u nás uspějete?</h2>
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                {whyItems || `${lang} se naučí mluvením, ne čtením pouček. Ve skupině mluvíte zlomky času a lektor nemá kapacitu opravovat jen vaše chyby. U nás mluvíte celých 60 minut a pozornost patří jen vám.`}
              </p>
              <ul className="space-y-4 font-medium text-foreground/90">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">1</div>
                  Mluvíte od první lekce
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">2</div>
                  Žádné učebnice, jen praxe
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">3</div>
                  Tempo přesně podle vás
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LANGUAGE TEACHERS */}
      {LANG_TEACHERS[pageId] && (
        <LanguageTeachersSection teachers={LANG_TEACHERS[pageId]} />
      )}

      {/* PRICING */}
      <PricingBlock />

      {/* TESTIMONIALS */}
      {pageTestimonials.length > 0 && (
        <section className="py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Zkušenosti našich studentů</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pageTestimonials.map((t, i) => (
                <TestimonialCard key={i} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LANGUAGE QUIZ */}
      {QUIZ_DATA[pageId as keyof typeof QUIZ_DATA] && (
        <LanguageQuiz
          lang={QUIZ_DATA[pageId as keyof typeof QUIZ_DATA].lang}
          langEmoji={QUIZ_DATA[pageId as keyof typeof QUIZ_DATA].langEmoji}
          questions={QUIZ_DATA[pageId as keyof typeof QUIZ_DATA].questions}
          whatsappMessage={whatsappMessage}
        />
      )}

      {/* FAQ & FORM */}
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

      {/* OTHER LANGUAGES */}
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
