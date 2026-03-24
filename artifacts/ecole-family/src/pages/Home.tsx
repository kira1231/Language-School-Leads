import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, MessageSquare, Briefcase, Plane, Globe2, Sparkles, Star } from "lucide-react";
import { getWhatsAppLink, WA_MESSAGES } from "@/config";
import { useSEO } from "@/hooks/use-seo";
import PricingBlock from "@/components/PricingBlock";
import TestimonialCard, { TESTIMONIALS } from "@/components/TestimonialCard";
import FaqAccordion from "@/components/FaqAccordion";
import LeadForm from "@/components/LeadForm";

const BENEFITS = [
  { title: "Mluvíte od první minuty", text: "Žádné čekání na ostatní. Vy jste středem lekce a konverzujete 60 minut." },
  { title: "Vlastní tempo", text: "Opakujete, co potřebujete zrovna vy, ne co diktuje rychlost skupiny." },
  { title: "Okamžitá zpětná vazba", text: "Lektor slyší a opravuje pouze vaše chyby, učíte se rychleji." },
  { title: "Témata, která vás zajímají", text: "Žádné nudné učebnice. Trénujeme situace, které reálně využijete." },
  { title: "Rychlejší pokrok", text: "Zaneprázdnění dospělí neztrácí čas hromadnými cvičeními." },
  { title: "Podpora v chatu", text: "Zaseknutí u úkolu? Napište lektorovi na WhatsApp i mezi lekcemi." },
];

const AUDIENCES = [
  { icon: Briefcase, title: "Práce a kariéra", text: "Pohovory, e-maily, prezentace s jistotou." },
  { icon: Plane, title: "Cestování", text: "Restaurace, letiště a plynulé konverzace na cestách." },
  { icon: Globe2, title: "Stěhování do zahraničí", text: "Příprava na každodenní život v nové zemi." },
  { icon: MessageSquare, title: "Každodenní komunikace", text: "Odbourání studu a bloků z mluvení s cizinci." },
  { icon: Sparkles, title: "Osobní rozvoj", text: "Rozšiřte si obzory a trénujte paměť novým jazykem." },
];

const LANGUAGES = [
  { id: "anglictina", name: "Angličtina", flag: "🇬🇧", desc: "Mezinárodní jazyk byznysu a cestování." },
  { id: "francouzstina", name: "Francouzština", flag: "🇫🇷", desc: "Jazyk kultury, gastronomie a Paříže." },
  { id: "spanelstina", name: "Španělština", flag: "🇪🇸", desc: "Živý a rozšířený jazyk plný energie." },
  { id: "nemcina", name: "Němčina", flag: "🇩🇪", desc: "Logická, strukturovaná a žádaná na trhu práce." },
  { id: "italstina", name: "Italština", flag: "🇮🇹", desc: "Zpěvná a krásná, pro radost ze života." },
];

const TEACHERS = [
  {
    photo: "images/teacher-karolina.png",
    name: "Karolína Nováková",
    langs: "Francouzština · Angličtina",
    spec: "Konverzace a výslovnost",
    level: "C2",
    quote: "Lekce se mnou jsou jako rozhovor u kávy. Zaměříme se na to, co potřebujete v praxi.",
    rating: 5,
  },
  {
    photo: "images/teacher-tomas.png",
    name: "Tomáš Kratochvíl",
    langs: "Angličtina · Němčina",
    spec: "Business angličtina",
    level: "C2",
    quote: "Strukturovaný a přímý přístup. Rychle vás připravím na pracovní výzvy.",
    rating: 5,
  },
  {
    photo: "images/teacher-elena.png",
    name: "Elena Vasylyeva",
    langs: "Španělština · Italština",
    spec: "Začátečníci a A2–B1",
    level: "C1/C2",
    quote: "Předám vám energii jižních národů. Zbavíte se strachu z dělání chyb.",
    rating: 5,
  },
  {
    photo: "images/teacher-marek.png",
    name: "Marek Žídek",
    langs: "Němčina",
    spec: "Gramatika a struktura",
    level: "Nativní C2",
    quote: "Němčina dává smysl. Ukážu vám její logiku přirozeně, bez biflování.",
    rating: 5,
  },
];

export default function Home() {
  useSEO({
    title: "Online jazykové kurzy | Écôle Family",
    description: "Individuální online lekce angličtiny, francouzštiny, španělštiny, němčiny a italštiny. 1 na 1 s lektorem. Zkušební lekce 490 Kč."
  });

  return (
    <div className="bg-background pt-20">
      {/* HERO SECTION */}
      <section className="bg-hero-gradient relative pt-20 pb-28 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-[100px]"
            style={{ background: "radial-gradient(ellipse, hsl(293 85% 61%), transparent 70%)" }} />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]"
            style={{ background: "radial-gradient(ellipse, hsl(278 60% 46%), transparent 70%)" }} />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-semibold mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Online · 1 na 1 · Flexibilní
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight text-foreground mb-8 leading-[1.05]">
              Přestaňte se učit jazyky.<br />
              <span className="text-gradient">Začněte jimi mluvit.</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              Učte se 1 na 1 s lektorem. Efektivněji než ve skupině, vlastním tempem a s podporou i mezi lekcemi.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a href={getWhatsAppLink(WA_MESSAGES.general)} target="_blank" rel="noopener" 
                className="pill-button-whatsapp text-lg w-full sm:w-auto px-10 py-4 shadow-xl"
                data-cta="hero-whatsapp"
              >
                Zarezervovat zkušební lekci
              </a>
              <a href="#jak-to-funguje" className="pill-button-outline text-lg w-full sm:w-auto px-10 py-4">
                Zjistit více
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm md:text-base font-medium text-foreground/70">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> 60 minut 1 na 1</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Flexibilní rozvrh</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Podpora v chatu</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Online odkudkoliv</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY 1:1 */}
      <section className="py-28 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-5">Proč jsou individuální lekce efektivnější?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Zahodili jsme osnovy, které brzdí dospělé studenty. Zaměřujeme se na to jediné, co funguje – komunikaci.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="glass-panel p-8 rounded-[2rem] hover:shadow-hover transition-all duration-300 group">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform"
                  style={{ background: "linear-gradient(135deg, hsl(278 60% 46%), hsl(293 85% 55%))" }}>
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{b.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{b.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IS IT FOR */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Pro koho jsou naše lekce?</h2>
          <div className="flex flex-wrap justify-center gap-5 max-w-5xl mx-auto">
            {AUDIENCES.map((a, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm w-full md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.25rem)] flex gap-4 hover:border-primary/30 hover:shadow-md transition-all">
                <div className="mt-1 w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg, hsl(278 60% 46% / 0.1), hsl(293 85% 55% / 0.1))" }}>
                  <a.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">{a.title}</h4>
                  <p className="text-sm text-muted-foreground">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="jak-to-funguje" className="py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-20">Jak to funguje?</h2>
          <div className="space-y-14">
            {[
              { num: 1, title: "Rezervujete si zkušební lekci", text: "Napíšete nám na WhatsApp nebo vyplníte krátký formulář dole na stránce." },
              { num: 2, title: "Spojíme vás s lektorem", text: "Do 24 hodin se ozveme zpět, probere možnosti a domluvíme termín první lekce." },
              { num: 3, title: "Zkušební lekce a nastavení cílů", text: "Čeká vás přátelský rozhovor, žádný stresující test. Zjistíme vaši úroveň a nastavíme plán." },
              { num: 4, title: "Pokračujete balíčkem lekcí", text: "Pokud se vám přístup líbí, vyberete si balíček, který vám dává časově i finančně smysl." }
            ].map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex gap-6 md:gap-10 items-start group">
                <div className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-white shadow-md flex items-center justify-center text-xl md:text-2xl font-black text-white transition-all duration-500"
                  style={{ background: "linear-gradient(135deg, hsl(278 60% 46%), hsl(293 85% 55%))" }}>
                  {step.num}
                </div>
                <div className="pt-2 md:pt-3">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Jazyky, které učíme</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {LANGUAGES.map((lang) => (
              <Link key={lang.id} href={`/${lang.id}`} className="group block glass-panel p-6 rounded-3xl hover:border-primary hover:shadow-hover transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-4xl">{lang.flag}</span>
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:text-white transition-all duration-300"
                    style={{ background: "none" }}
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ background: "linear-gradient(135deg, hsl(278 60% 46%), hsl(293 85% 55%))" }}>
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{lang.name}</h3>
                <p className="text-sm text-muted-foreground">{lang.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PricingBlock />

      {/* TEACHERS */}
      <section className="py-28 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-5">Vaši lektoři</h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">Vybrali jsme lidi, se kterými si budete chtít povídat.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {TEACHERS.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-panel p-6 rounded-3xl flex gap-5 hover:shadow-hover transition-all duration-300 border border-border/60 hover:border-primary/20">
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
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="text-xs font-semibold px-2.5 py-1 bg-primary/10 text-primary rounded-full">{t.langs}</span>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full">{t.spec}</span>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-muted text-muted-foreground rounded-full">{t.level}</span>
                  </div>
                  <p className="text-muted-foreground text-sm italic leading-relaxed">"{t.quote}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Co říkají naši studenti</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL SECTION (FAQ + FORM) */}
      <section className="py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Časté dotazy</h2>
              <FaqAccordion />
            </div>
            
            <div id="kontakt" className="bg-gradient-to-br from-secondary to-white border-2 border-primary/10 p-8 md:p-12 rounded-[3rem] text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-40 pointer-events-none"
                style={{ background: "radial-gradient(ellipse, hsl(293 85% 61%), transparent)" }} />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-5">Začněte ještě dnes</h2>
                <p className="text-lg text-muted-foreground mb-10">
                  Zkušební lekce stojí 490 Kč a trvá plných 60 minut. Žádné závazky.
                </p>
                
                <div className="flex flex-col gap-4 max-w-sm mx-auto mb-12">
                  <a href={getWhatsAppLink(WA_MESSAGES.general)} target="_blank" rel="noopener" className="pill-button-whatsapp w-full text-lg py-4" data-cta="final-cta-whatsapp">
                    Napsat na WhatsApp
                  </a>
                </div>

                <div className="relative pt-8 border-t border-border">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-br from-secondary to-white px-4 text-sm font-medium text-muted-foreground whitespace-nowrap">Nebo nám nechte kontakt</span>
                  <LeadForm language="obecná poptávka" page="homepage" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
