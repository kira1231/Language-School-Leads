import { Award, Heart, Globe, MessageSquare } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function About() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-6">
              Vítejte v <span className="text-primary">Écôle Family</span>
            </h1>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Začali jsme v roce 2020 s jednoduchou myšlenkou: jazyky se nemají "studovat" z učebnic a doplňovacích cvičení. Jazyky se mají používat k propojování lidí.
              </p>
              <p>
                Spousta studentů k nám přichází se stejným příběhem – učí se anglicky, francouzsky nebo španělsky už 5 let, ale když je na ulici osloví cizinec, zpanikaří. Náš cíl je tento strach absolutně odbourat.
              </p>
              <p>
                Jsme tým lektorů, kteří milují jazyky a cestování. Naše lekce připomínají spíše posezení s přáteli u kávy než klasickou školu. Vytváříme bezpečné, přátelské prostředí, kde je normální dělat chyby. Protože jen díky chybám se můžete zlepšit.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: Heart, title: "Více než 200", desc: "Spokojených studentů, kteří začali skutečně mluvit" },
              { icon: Award, title: "Zkušení lektoři", desc: "S praxí a pobyty v Paříži, Madridu i Londýně" },
              { icon: Globe, title: "Online od r. 2020", desc: "100% digitální výuka odkudkoliv na světě" },
              { icon: MessageSquare, title: "80% konverzace", desc: "Neustálé mluvení na každé lekci zaručeno" },
            ].map((stat, i) => (
              <div key={i} className="bg-secondary/40 p-8 rounded-3xl border border-secondary text-center hover:-translate-y-1 transition-transform duration-300">
                <stat.icon className="w-8 h-8 mx-auto text-primary mb-4" />
                <h4 className="text-xl font-bold text-foreground mb-2">{stat.title}</h4>
                <p className="text-sm text-muted-foreground">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary/20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Máte otázky? Ozvěte se nám.</h2>
          <p className="text-lg text-muted-foreground">Jsme tu pro vás a rádi vám poradíme s výběrem kurzu.</p>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="text-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-border">
              <span className="text-2xl">📧</span>
            </div>
            <h3 className="font-bold text-lg mb-1">E-mail</h3>
            <a href="mailto:info@ecolefamily.cz" className="text-primary hover:underline">info@ecolefamily.cz</a>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-border">
              <span className="text-2xl">📞</span>
            </div>
            <h3 className="font-bold text-lg mb-1">Telefon</h3>
            <a href="tel:+420777123456" className="text-primary hover:underline">+420 777 123 456</a>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-border">
              <span className="text-2xl">🕒</span>
            </div>
            <h3 className="font-bold text-lg mb-1">Provozní doba</h3>
            <p className="text-muted-foreground">Po - Pá: 8:00 - 20:00</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
      
    </div>
  );
}
