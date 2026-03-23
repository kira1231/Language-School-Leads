import { useSEO } from "@/hooks/use-seo";
import { CheckCircle2, Heart, Users, Calendar, Star } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { getWhatsAppLink, WA_MESSAGES } from "@/config";

export default function About() {
  useSEO({
    title: "O nás – Écôle Family | Online jazyková škola",
    description: "Kdo jsme a proč učíme jazyky jinak. Zjistěte více o našem individuálním přístupu a lektorech."
  });

  return (
    <div className="bg-background pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 pt-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Kdo jsme a proč to děláme jinak</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Écôle Family vznikla z jednoduché myšlenky: jazyky se nemají jen „studovat“ z učebnic a doplňovacích cvičení. Jazyky se mají používat k propojování lidí.
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-foreground/80 mb-20 bg-white p-8 md:p-12 rounded-3xl shadow-card border border-border/50">
          <p>
            Sami jsme zažili, jak klasické skupinové kurzy plýtvají vaším časem. Sedíte v místnosti s dalšími osmi lidmi, čekáte, až na vás přijde řada s přečtením jedné věty, a když jdete po lekci domů, uvědomíte si, že jste nahlas mluvili maximálně tři minuty.
          </p>
          <p>
            Dospělý člověk, který má práci, rodinu a málo volného času, potřebuje úplně jiný přístup. Potřebuje flexibilitu, potřebuje mluvit o tématech ze svého oboru a potřebuje vědět, že se lektor soustředí výhradně na jeho chyby.
          </p>
          <p>
            Proto jsme vybudovali tým lektorů, kteří sdílejí naši filozofii. Naše lekce připomínají spíše příjemné posezení s přáteli u kávy než klasickou školu. Vytváříme bezpečné prostředí, kde je normální dělat chyby. Protože jen díky chybám a jejich okamžité laskavé opravě se můžete opravdu zlepšit.
          </p>
        </div>

        <h2 className="text-3xl font-bold mb-10 text-center">Proč to děláme jinak</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          <div className="p-8 rounded-3xl bg-secondary/50 border border-border/60">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
              Skutečně individuální přístup
            </h3>
            <p className="text-muted-foreground">Nejedeme podle jedné šablony. Každý student dostane plán sestavený přímo na míru jeho cílům a časovým možnostem.</p>
          </div>
          <div className="p-8 rounded-3xl bg-secondary/50 border border-border/60">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
              Lektoři jako partneři
            </h3>
            <p className="text-muted-foreground">Vybrali jsme lidi s empatií a zkušenostmi ze zahraničí. Nejsou to přísní učitelé, ale vaši průvodci jazykem.</p>
          </div>
          <div className="p-8 rounded-3xl bg-secondary/50 border border-border/60">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
              Výsledky místo procesu
            </h3>
            <p className="text-muted-foreground">Nezajímá nás, kolik kapitol v učebnici probereme. Zajímá nás, jestli si na dovolené dokážete suverénně objednat.</p>
          </div>
          <div className="p-8 rounded-3xl bg-secondary/50 border border-border/60">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
              Podpora i mimo lekce
            </h3>
            <p className="text-muted-foreground">Jste v kontaktu s lektorem i mezi hodinami přes chat. Učení tak probíhá plynule a přirozeně celý týden.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          <div className="text-center p-6 bg-white rounded-2xl border border-border">
            <Users className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-black mb-1">200+</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Studentů</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-border">
            <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-black mb-1">5</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Jazyků</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-border">
            <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-black mb-1">2020</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Založení</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl border border-border">
            <Star className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-black mb-1">4.9</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Hodnocení</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-secondary p-10 md:p-14 rounded-[3rem] text-center shadow-lg border border-border/50">
          <h2 className="text-3xl font-bold mb-6">Chcete to zkusit jinak?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Rezervujte si úvodní zkušební lekci a zjistěte, jestli vám náš styl vyhovuje.
          </p>
          <div className="flex justify-center mb-12">
            <a href={getWhatsAppLink(WA_MESSAGES.general)} target="_blank" rel="noopener" className="pill-button-whatsapp text-lg px-8">
              Napsat na WhatsApp
            </a>
          </div>
          <div className="border-t border-border pt-8 mt-4 relative">
             <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 bg-transparent backdrop-blur-md rounded-full text-sm text-muted-foreground">Případně vyplňte formulář</span>
             <LeadForm language="obecná poptávka" page="o-nas" />
          </div>
        </div>
      </div>
    </div>
  );
}
