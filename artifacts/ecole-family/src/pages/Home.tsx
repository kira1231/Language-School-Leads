import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Play, MessageSquare, Briefcase, Plane, Globe2, Sparkles } from "lucide-react";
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
  { initials: "K", bg: "bg-[#7C3AED]/20", text: "text-[#7C3AED]", name: "Karolína Nováková", langs: "Francouzština, Angličtina", level: "C2", quote: "Lekce se mnou jsou jako rozhovor u kávy. Zaměříme se na to, co potřebujete v praxi." },
  { initials: "T", bg: "bg-[#0284c7]/20", text: "text-[#0284c7]", name: "Tomáš Kratochvíl", langs: "Angličtina, Němčina", level: "C2", quote: "Strukturovaný a přímý přístup. Rychle vás připravím na pracovní výzvy." },
  { initials: "E", bg: "bg-[#e11d48]/20", text: "text-[#e11d48]", name: "Elena Vasylyeva", langs: "Španělština, Italština", level: "C1/C2", quote: "Předám vám energii jižních národů. Zbavíte se strachu z dělání chyb." },
  { initials: "M", bg: "bg-[#ea580c]/20", text: "text-[#ea580c]", name: "Marek Žídek", langs: "Němčina", level: "C2 Nativní", quote: "Němčina dává smysl. Ukážu vám její logiku přirozeně, bez biflování." },
];

const QUIZ_QUESTIONS = [
  { q: "Co znamená anglicky 'to negotiate'?", opts: ["Navigovat", "Vyjednávat", "Negativně reagovat", "Řídit"], ans: 1 },
  { q: "Jak se řekne francouzsky 'Kde je stanice metra?'", opts: ["Où est la gare?", "Où est la station de métro?", "Comment allez-vous?", "Je voudrais une bière"], ans: 1 },
  { q: "Co je správná věta ve španělštině?", opts: ["Yo tengo hambre", "Yo tiene hambre", "Yo tener hambre", "Yo tengo hambrero"], ans: 0 },
  { q: "Jak se řekne 'Rád vás poznávám' v němčině?", opts: ["Guten Morgen", "Es freut mich, Sie kennenzulernen", "Ich bin sehr müde", "Auf Wiedersehen"], ans: 1 },
  { q: "Co znamená italsky 'Vorrei un caffè, per favore'?", opts: ["Chci jít spát", "Kde je kavárna?", "Chtěl bych kávu, prosím", "Máte dobrou kávu?"], ans: 2 },
];

export default function Home() {
  useSEO({
    title: "Online jazykové kurzy | Écôle Family",
    description: "Individuální online lekce angličtiny, francouzštiny, španělštiny, němčiny a italštiny. 1 na 1 s lektorem. Zkušební lekce 490 Kč."
  });

  const [quizState, setQuizState] = useState({ current: 0, score: 0, finished: false });

  const handleAnswer = (optIndex: number) => {
    const isCorrect = optIndex === QUIZ_QUESTIONS[quizState.current].ans;
    const nextScore = isCorrect ? quizState.score + 1 : quizState.score;
    
    if (quizState.current < QUIZ_QUESTIONS.length - 1) {
      setQuizState({ current: quizState.current + 1, score: nextScore, finished: false });
    } else {
      setQuizState({ current: quizState.current, score: nextScore, finished: true });
    }
  };

  const resetQuiz = () => setQuizState({ current: 0, score: 0, finished: false });

  return (
    <div className="bg-background pt-20">
      {/* HERO SECTION */}
      <section className="bg-hero-gradient relative pt-16 pb-24 md:pt-28 md:pb-32 overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-overlay pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-extrabold tracking-tight text-foreground mb-8 leading-[1.1]">
              Přestaňte se učit jazyky.<br className="hidden md:block" />
              <span className="text-gradient">Začněte jimi mluvit.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              Učte se 1 na 1 s lektorem. Efektivněji než ve skupině, vlastním tempem a s podporou i mezi lekcemi. Žádné nudné učebnice, jen praktické mluvení od první minuty.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <a href={getWhatsAppLink(WA_MESSAGES.general)} target="_blank" rel="noopener" className="pill-button-whatsapp text-lg w-full sm:w-auto px-10">
                Zarezervovat zkušební lekci
              </a>
              <a href="#jak-to-funguje" className="pill-button-outline text-lg w-full sm:w-auto px-10 bg-white/50 backdrop-blur-sm">
                Zjistit více
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm md:text-base font-medium text-foreground/80">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> 60 minut 1 na 1</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Flexibilní rozvrh</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Podpora v chatu</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Online odkudkoliv</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY 1:1 */}
      <section className="py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Proč jsou individuální lekce efektivnější?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Zahodili jsme osnovy, které brzdí dospělé studenty. Zaměřujeme se na to jediné, co funguje – komunikaci.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BENEFITS.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-panel p-8 rounded-[2rem] hover:shadow-hover transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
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
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Pro koho jsou naše lekce?</h2>
          <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
            {AUDIENCES.map((a, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] flex gap-4 hover:border-primary/30 transition-colors">
                <div className="mt-1"><a.icon className="w-6 h-6 text-primary" /></div>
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
      <section id="jak-to-funguje" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Jak to funguje?</h2>
          <div className="space-y-12">
            {[
              { num: 1, title: "Rezervujete si zkušební lekci", text: "Napíšete nám na WhatsApp nebo vyplníte krátký formulář dole na stránce." },
              { num: 2, title: "Spojíme vás s lektorem", text: "Do 24 hodin se ozveme zpět, probere možnosti a domluvíme termín první lekce." },
              { num: 3, title: "Zkušební lekce a nastavení cílů", text: "Čeká vás přátelský rozhovor, žádný stresující test. Zjistíme vaši úroveň a nastavíme plán." },
              { num: 4, title: "Pokračujete balíčkem lekcí", text: "Pokud se vám přístup líbí, vyberete si balíček, který vám dává časově i finančně smysl." }
            ].map((step, i) => (
              <div key={i} className="flex gap-6 md:gap-8 items-start group">
                <div className="shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-full bg-secondary border-4 border-white shadow-md flex items-center justify-center text-xl md:text-3xl font-black text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  {step.num}
                </div>
                <div className="pt-2 md:pt-4">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-lg">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Jazyky, které učíme</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {LANGUAGES.map((lang) => (
              <Link key={lang.id} href={`/${lang.id}`} className="group block glass-panel p-6 rounded-3xl hover:border-primary transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-4xl">{lang.flag}</span>
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5" />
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
      <section className="py-24 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Vaši lektoři</h2>
            <p className="text-lg text-muted-foreground">Vybrali jsme lidi, se kterými si budete chtít povídat.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TEACHERS.map((t, i) => (
              <div key={i} className="border-2 border-border p-6 rounded-3xl flex flex-col sm:flex-row gap-6 hover:border-primary/30 transition-colors">
                <div className={`w-20 h-20 shrink-0 rounded-full ${t.bg} ${t.text} flex items-center justify-center text-3xl font-black`}>
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">{t.name}</h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs font-semibold px-2 py-1 bg-secondary text-primary rounded-md">{t.langs}</span>
                    <span className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded-md">Úroveň {t.level}</span>
                  </div>
                  <p className="text-muted-foreground text-sm italic">"{t.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Co říkají naši studenti</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* LEVEL TEST QUIZ */}
      <section className="py-24 bg-[#111111] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Otestujte svou přibližnou úroveň</h2>
            <p className="text-white/60">5 krátkých otázek, abyste měli lepší představu. Výsledek je orientační.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[2.5rem]">
            {!quizState.finished ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-center mb-8 text-sm font-semibold text-white/50 uppercase tracking-wider">
                  <span>Otázka {quizState.current + 1} z {QUIZ_QUESTIONS.length}</span>
                  <span>Skóre: {quizState.score}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-8 text-white">{QUIZ_QUESTIONS[quizState.current].q}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {QUIZ_QUESTIONS[quizState.current].opts.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      className="text-left px-6 py-4 rounded-xl bg-white/5 hover:bg-primary text-white border border-white/10 hover:border-primary transition-all font-medium text-lg"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center animate-in fade-in zoom-in-95 duration-500">
                <div className="w-20 h-20 mx-auto bg-primary rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl font-black text-white">{quizState.score}/{QUIZ_QUESTIONS.length}</span>
                </div>
                <h3 className="text-3xl font-bold mb-4 text-white">Tady je výsledek</h3>
                <p className="text-xl text-white/80 mb-10 max-w-md mx-auto">
                  {quizState.score <= 1 && "Začátečník – ideální čas začít od úplných základů."}
                  {quizState.score > 1 && quizState.score <= 3 && "Mírně pokročilý – víte základy, teď je čas přejít ke skutečné komunikaci a praxi."}
                  {quizState.score > 3 && "Pokročilý – pojďme dál. Zaměříme se na plynnost a jemnosti jazyka v konverzaci."}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href={getWhatsAppLink(WA_MESSAGES.general)} target="_blank" rel="noopener" className="pill-button-whatsapp">
                    Rezervovat zkušební lekci
                  </a>
                  <button onClick={resetQuiz} className="pill-button bg-white/10 hover:bg-white/20 text-white">
                    Zkusit znovu
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FINAL SECTION (FAQ + FORM) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Časté dotazy</h2>
              <FaqAccordion />
            </div>
            
            <div id="kontakt" className="bg-gradient-to-br from-secondary to-white border-2 border-primary/10 p-8 md:p-12 rounded-[3rem] text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Začněte ještě dnes</h2>
                <p className="text-lg text-muted-foreground mb-10">
                  Zkušební lekce stojí 490 Kč a trvá plných 60 minut. Žádné závazky – pokud vás kurz nenadchne, nekupujete nic dalšího.
                </p>
                
                <div className="flex flex-col gap-4 max-w-sm mx-auto mb-12">
                  <a href={getWhatsAppLink(WA_MESSAGES.general)} target="_blank" rel="noopener" className="pill-button-whatsapp w-full text-lg py-4">
                    Napsat na WhatsApp
                  </a>
                </div>

                <div className="relative pt-8 border-t border-border">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-br from-secondary to-white px-4 text-sm font-medium text-muted-foreground">Nebo nám nechte kontakt</span>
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
