import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppLink } from "@/config";
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from "lucide-react";

interface QuizQuestion {
  q: string;
  hint?: string;
  opts: string[];
  ans: number;
  explanation?: string;
}

interface LanguageQuizProps {
  lang: string;
  langEmoji: string;
  questions: QuizQuestion[];
  whatsappMessage: string;
}

const LEVELS = [
  { min: 0, max: 1, label: "Začátečník (A1)", desc: "Perfektní základ pro start! S lektorem 1 na 1 pokročíte od základů rychleji, než si myslíte." },
  { min: 2, max: 3, label: "Mírně pokročilý (A2–B1)", desc: "Základy máte. Teď je čas přejít od gramatiky ke skutečné konverzaci." },
  { min: 4, max: 4, label: "Pokročilý (B2+)", desc: "Výborně! Zaměříme se na plynnost, idiomy a jemnosti jazyka." },
  { min: 5, max: 5, label: "Velmi pokročilý (C1)", desc: "Skvělé! Pojďme doladit styl, nuance a zvládnout i ta nejtěžší témata." },
];

const getLevel = (score: number, total: number) => {
  const pct = score / total;
  if (pct <= 0.2) return LEVELS[0];
  if (pct <= 0.6) return LEVELS[1];
  if (pct <= 0.8) return LEVELS[2];
  return LEVELS[3];
};

export default function LanguageQuiz({ lang, langEmoji, questions, whatsappMessage }: LanguageQuizProps) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[current].ans) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setFinished(false);
  };

  const q = questions[current];
  const level = getLevel(score, questions.length);
  const progress = ((current + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <section className="py-20 bg-[#0D0A14] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] opacity-30 rounded-full blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(278 60% 46%) 0%, hsl(293 85% 61%) 100%)" }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-6 text-sm font-semibold text-white/70">
            <span>{langEmoji}</span>
            Rychlý test úrovně {lang}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Kde se teď nacházíte?
          </h2>
          <p className="text-white/60 text-lg">
            {questions.length} otázek · 2 minuty · bez stresu
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] overflow-hidden">
          {/* Progress bar */}
          <div className="h-1 bg-white/10">
            <motion.div
              className="h-full"
              style={{ background: "linear-gradient(90deg, hsl(278 60% 46%), hsl(293 85% 61%))" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <div className="p-8 md:p-12">
            <AnimatePresence mode="wait">
              {!finished ? (
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-6 text-sm font-semibold text-white/40 uppercase tracking-wider">
                    <span>Otázka {current + 1} / {questions.length}</span>
                    <span className="text-white/60">Skóre: {score}</span>
                  </div>

                  {q.hint && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-white/50 text-sm mb-4">
                      💡 {q.hint}
                    </div>
                  )}

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-8 leading-snug">
                    {q.q}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {q.opts.map((opt, i) => {
                      let cls = "text-left px-5 py-4 rounded-xl border transition-all font-medium text-base cursor-pointer ";
                      if (!answered) {
                        cls += "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20";
                      } else if (i === q.ans) {
                        cls += "bg-green-500/20 border-green-500/50 text-green-300";
                      } else if (i === selected && i !== q.ans) {
                        cls += "bg-red-500/20 border-red-500/50 text-red-300";
                      } else {
                        cls += "bg-white/5 border-white/10 text-white/40";
                      }
                      return (
                        <button key={i} onClick={() => handleAnswer(i)} className={cls}>
                          <span className="flex items-center gap-3">
                            {answered && i === q.ans && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                            {answered && i === selected && i !== q.ans && <XCircle className="w-4 h-4 shrink-0" />}
                            {opt}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      {q.explanation && (
                        <p className="text-white/50 text-sm flex-1">{q.explanation}</p>
                      )}
                      <button
                        onClick={handleNext}
                        className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all hover:-translate-y-0.5"
                        style={{ background: "linear-gradient(135deg, hsl(278 60% 46%), hsl(293 85% 55%))" }}
                      >
                        {current < questions.length - 1 ? "Další otázka" : "Zobrazit výsledek"}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6 text-4xl font-black text-white"
                    style={{ background: "linear-gradient(135deg, hsl(278 60% 46%), hsl(293 85% 55%))" }}
                  >
                    {score}/{questions.length}
                  </div>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-4">
                    {level.label}
                  </div>
                  <p className="text-white/70 text-lg mb-10 max-w-md mx-auto leading-relaxed">
                    {level.desc}
                  </p>

                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 mb-8">
                    <p className="text-white font-semibold text-lg mb-1">
                      Chcete zjistit svou skutečnou úroveň?
                    </p>
                    <p className="text-white/60">
                      Zarezervujte si zkušební lekci — 60 minut, 490 Kč, žádné závazky.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href={getWhatsAppLink(whatsappMessage)}
                      target="_blank"
                      rel="noopener"
                      className="pill-button-whatsapp text-lg px-8"
                      data-cta="quiz-result-whatsapp"
                    >
                      Zarezervovat zkušební lekci
                    </a>
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold bg-white/10 hover:bg-white/20 text-white transition-all"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Zkusit znovu
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export const QUIZ_DATA = {
  anglictina: {
    lang: "angličtiny",
    langEmoji: "🇬🇧",
    questions: [
      {
        q: "Which sentence is correct?",
        hint: "Přítomný čas průběhový",
        opts: ["She is knowing the answer", "She knows the answer", "She know the answer", "She are knowing the answer"],
        ans: 1,
        explanation: "Know je stavové sloveso — nepoužíváme ho v průběhovém čase."
      },
      {
        q: "Choose the right word: 'She has worked here ___ 2019.'",
        hint: "For vs. since",
        opts: ["for", "since", "from", "during"],
        ans: 1,
        explanation: "Since = od konkrétního bodu v čase. For = po určitou dobu."
      },
      {
        q: "What does 'to procrastinate' mean?",
        opts: ["Plánovat dopředu", "Odkládat úkoly na later", "Pracovat velmi tvrdě", "Cestovat v práci"],
        ans: 1,
        explanation: "Procrastinate = odkládat povinnosti na pozdější dobu."
      },
      {
        q: "'If I ___ you, I'd apologize.' — fill in the blank.",
        hint: "Druhý kondicionál",
        opts: ["am", "would be", "were", "had been"],
        ans: 2,
        explanation: "Druhý kondicionál: If + past simple (were pro I/he/she/it)."
      },
    ]
  },
  francouzstina: {
    lang: "francouzštiny",
    langEmoji: "🇫🇷",
    questions: [
      {
        q: "Comment dit-on 'Je suis fatigué(e)' en tchèque?",
        hint: "Základní věta",
        opts: ["Jsem šťastný/á", "Jsem unavený/á", "Jsem hladový/á", "Jsem ztracený/á"],
        ans: 1,
        explanation: "Fatigué(e) = unavený/á. Je suis = jsem."
      },
      {
        q: "Quel est le bon article? '___ livre est intéressant.'",
        hint: "Rody podstatných jmen",
        opts: ["La", "Le", "Les", "Un"],
        ans: 1,
        explanation: "Livre (kniha) je mužského rodu → Le livre."
      },
      {
        q: "Que signifie 'Il fait beau aujourd'hui'?",
        opts: ["Jsem nemocný", "Dnes je hezky", "Je to daleko", "Jdu nakupovat"],
        ans: 1,
        explanation: "Il fait beau = je hezky (počasí). Aujourd'hui = dnes."
      },
      {
        q: "Choisissez la bonne forme: 'Nous ___ au cinéma hier.'",
        hint: "Passé composé",
        opts: ["allons", "sommes allés", "avons allé", "allions"],
        ans: 1,
        explanation: "Aller tvoří passé composé s être: nous sommes allés."
      },
    ]
  },
  spanelstina: {
    lang: "španělštiny",
    langEmoji: "🇪🇸",
    questions: [
      {
        q: "¿Cuál es la traducción correcta de 'Tengo hambre'?",
        opts: ["Mám žízeň", "Jsem nemocný", "Mám hlad", "Jsem unavený"],
        ans: 2,
        explanation: "Tener hambre = mít hlad. ¡Muy importante en España!"
      },
      {
        q: "Elige la forma correcta del verbo: 'Ella ___ estudiante.'",
        hint: "Ser vs. Estar",
        opts: ["está", "es", "ha", "tiene"],
        ans: 1,
        explanation: "Ser se používá pro trvalé vlastnosti a povolání/identity."
      },
      {
        q: "¿Qué significa 'Por favor, ¿dónde está el baño?'",
        opts: ["Kolik to stojí?", "Kde je prosím záchod?", "Jak se jmenuješ?", "Chci jíst"],
        ans: 1,
        explanation: "Dónde está = kde je. Baño = koupelna/záchod. Por favor = prosím."
      },
      {
        q: "'Ayer ___ al mercado.' — elige el verbo correcto.",
        hint: "Pretérito indefinido",
        opts: ["voy", "iré", "fui", "iba"],
        ans: 2,
        explanation: "Fui = šel/šla jsem (pretérito indefinido od ir)."
      },
    ]
  },
  nemcina: {
    lang: "němčiny",
    langEmoji: "🇩🇪",
    questions: [
      {
        q: "Was bedeutet 'Entschuldigung, wo ist der Bahnhof?'",
        opts: ["Kolik stojí lístek?", "Promiňte, kde je nádraží?", "Kdy odjíždí vlak?", "Musím přestoupit?"],
        ans: 1,
        explanation: "Entschuldigung = promiňte. Bahnhof = nádraží. Wo ist = kde je."
      },
      {
        q: "Welcher Artikel ist richtig? '___ Hund ist klein.'",
        hint: "Rody podstatných jmen",
        opts: ["Die", "Das", "Der", "Ein"],
        ans: 2,
        explanation: "Hund (pes) je mužského rodu → Der Hund."
      },
      {
        q: "Was ist die korrekte Satzstellung? Ich ___ gestern ins Kino ___.",
        hint: "Perfekt — složené časy",
        opts: ["habe / gegangen", "bin / gegangen", "war / gegangen", "habe / gehen"],
        ans: 1,
        explanation: "Pohybová slovesa v Perfektu: sein + Partizip II (gegangen)."
      },
      {
        q: "Wie sagt man 'Ich freue mich, Sie kennenzulernen' auf Tschechisch?",
        opts: ["Jak se jmenuješ?", "Těší mě, že vás poznávám", "Jak se máš?", "Rád tě vidím"],
        ans: 1,
        explanation: "Typická formální pozdravná fráze v němčině."
      },
    ]
  },
  italstina: {
    lang: "italštiny",
    langEmoji: "🇮🇹",
    questions: [
      {
        q: "Cosa significa 'Vorrei un caffè, per favore'?",
        opts: ["Kde je kavárna?", "Máte dobrou kávu?", "Chtěl/a bych kávu, prosím", "Platím, prosím"],
        ans: 2,
        explanation: "Vorrei = chtěl/a bych (zdvořilá forma). Per favore = prosím."
      },
      {
        q: "Scegli l'articolo corretto: '___ pizza è buona.'",
        hint: "Rody v italštině",
        opts: ["Il", "La", "Lo", "L'"],
        ans: 1,
        explanation: "Pizza je ženského rodu → La pizza. Buona = dobrá."
      },
      {
        q: "Come si traduce 'Dove sei nato/a?'",
        opts: ["Kde bydlíš?", "Kde jsi se narodil/a?", "Kolik ti je let?", "Jak se jmenuješ?"],
        ans: 1,
        explanation: "Dove = kde. Essere nato/a = narodit se. Časté biografie."
      },
      {
        q: "Completa: 'Ieri ___ al mare con gli amici.'",
        hint: "Passato prossimo",
        opts: ["vado", "sono andato/a", "andrò", "andavo"],
        ans: 1,
        explanation: "Andare tvoří passato prossimo s essere: sono andato/a."
      },
    ]
  }
};
