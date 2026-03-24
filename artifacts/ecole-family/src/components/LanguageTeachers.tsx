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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Váš lektor</h2>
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
      name: "Sophie Wilson",
      spec: "Business angličtina",
      langs: "Rodilá mluvčí (UK)",
      quote: "Přestaňte se bát chyb. V pracovním prostředí jde o jistotu, ne o dokonalost. Budeme trénovat situace, které vás doopravdy čekají — pohovory, e-maily, schůzky.",
    },
    {
      photo: "images/teacher-en-james.png",
      name: "James Carter",
      spec: "Každodenní komunikace",
      langs: "Rodilý mluvčí (US)",
      quote: "Angličtina by vám měla přijít přirozeně, ne jako skládání puzzle. Zaměřím se na to, abyste mysleli anglicky, ne překládali z češtiny.",
    },
  ],
  francouzstina: [
    {
      photo: "images/teacher-fr-claire.png",
      name: "Claire Dubois",
      spec: "Konverzace & cestování",
      langs: "Rodilá mluvčí (Paris)",
      quote: "Francouzština není jen jazyk — je to způsob myšlení. Naučím vás ji tak, abyste se na výletě nebo v práci cítili jako doma.",
    },
    {
      photo: "images/teacher-fr-antoine.png",
      name: "Antoine Lefèvre",
      spec: "Přestěhování do Francie",
      langs: "Rodilý mluvčí (Lyon)",
      quote: "Přestěhovat se do Francie bez solidní francouzštiny je jako řídit auto bez mapy. Připravím vás na úřady, sousedy i každodenní řeč.",
    },
  ],
  spanelstina: [
    {
      photo: "images/teacher-es-isabella.png",
      name: "Isabella Martínez",
      spec: "Plynulá konverzace",
      langs: "Rodilá mluvčí (Madrid)",
      quote: "Španělština se musí cítit, ne jen memorovat. Jdeme rovnou do konverzace — chyby jsou součástí učení, ne důvod k zastavení.",
    },
    {
      photo: "images/teacher-es-carlos.png",
      name: "Carlos Ruiz",
      spec: "Cestování & každodenní řeč",
      langs: "Rodilý mluvčí (Buenos Aires)",
      quote: "Rád učím lidi, kteří chtějí mluvit — ne ty, co čekají, až budou připravení. Připravení nejste nikdy, ale mluvit můžete od prvního dne.",
    },
  ],
  nemcina: [
    {
      photo: "images/teacher-de-hannah.png",
      name: "Hannah Schmidt",
      spec: "Němčina pro práci",
      langs: "Rodilá mluvčí (Berlin)",
      quote: "Němčina má pravidla, a to je skvělé — dá se naučit systematicky. Projdeme strukturu tak, aby vám dávala smysl, a hned použijeme v praxi.",
    },
    {
      photo: "images/teacher-de-lukas.png",
      name: "Lukas Bauer",
      spec: "Přestěhování & byrokracie",
      langs: "Rodilý mluvčí (München)",
      quote: "Přestěhování je stres i bez jazykové bariéry. Pomohl jsem desítkám lidí, kteří se přestěhovali do německy mluvících zemí — naučím vás, co skutečně potřebujete.",
    },
  ],
  italstina: [
    {
      photo: "images/teacher-it-giulia.png",
      name: "Giulia Romano",
      spec: "Italský životní styl",
      langs: "Rodilá mluvčí (Roma)",
      quote: "Italština je música — musíte ji cítit. Začneme tím, co vás baví: food, cestování, kultura. A pak zjistíte, že jste se naučili mluvit, aniž jste to čekali.",
    },
    {
      photo: "images/teacher-it-marco.png",
      name: "Marco Ferrari",
      spec: "Konverzace & cestování",
      langs: "Rodilý mluvčí (Milano)",
      quote: "Italové mluví rukama i srdcem. Naučím vás nejen slova, ale i rytmus jazyka — to, co vás odliší od turisty s frázovníkem.",
    },
  ],
};
