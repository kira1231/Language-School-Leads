import { Link } from "wouter";
import { motion } from "framer-motion";
import { Target, MessageCircle, Calendar, UserCheck, MonitorPlay, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import TestimonialCard from "@/components/TestimonialCard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero background gradient" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/80 backdrop-blur-sm border border-primary/20 text-primary font-semibold text-sm mb-6 shadow-sm">
              Online jazyková škola pro dospělé
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-foreground leading-tight mb-8">
              Přestaňte se učit jazyk.<br />
              <span className="text-gradient">Začněte jím mluvit.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Individuální 1-on-1 online lekce zaměřené na skutečnou komunikaci. Žádné nudné učebnice, jen praktické mluvení od první minuty.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#kontakt" 
                className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground text-lg font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Rezervovat první lekci
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#jak-to-funguje" 
                className="w-full sm:w-auto px-8 py-4 bg-white text-foreground border border-border text-lg font-semibold rounded-2xl hover:bg-secondary hover:border-secondary transition-all duration-200 text-center"
              >
                Zjistit více
              </a>
            </div>
            
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm font-medium text-muted-foreground">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Angličtina</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Francouzština</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Španělština</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS GRID */}
      <section className="py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Proč si vybrat Écôle Family?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Tradiční školy se soustředí na gramatiku. My na to, abyste se domluvili v reálném světě.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: MessageCircle, title: "Mluvíte od první lekce", desc: "Až 80 % času lekce strávíte konverzací. Odbouráme váš strach z mluvení." },
              { icon: Target, title: "Lekce přímo na míru", desc: "Připravujete se na pohovor nebo dovolenou? Přizpůsobíme se vašim cílům." },
              { icon: Calendar, title: "Flexibilní rozvrh", desc: "Lekce plánujeme podle vašich časových možností. Ideální pro vytížené lidi." },
              { icon: UserCheck, title: "Zkušení lektoři", desc: "Profesionálové, kteří ví, jak vás rozmluvit a udržet motivaci." },
              { icon: MonitorPlay, title: "60minutové online lekce", desc: "Pohodlně z domova nebo kanceláře. Žádné dojíždění, maximální efektivita." },
              { icon: Zap, title: "Výsledky za týdny", desc: "Díky intenzivnímu 1-on-1 přístupu uvidíte pokrok mnohem rychleji než ve skupině." },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-secondary text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="jak-to-funguje" className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Začít je snadné</h2>
            <p className="text-lg text-muted-foreground">3 kroky k plynulé konverzaci v cizím jazyce.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border/80 -translate-y-1/2 z-0"></div>
            
            {[
              { step: "1", title: "Zvolíte si jazyk a cíl", desc: "Vyplníte krátký formulář. Zadáte jazyk, vaši úroveň a čeho chcete dosáhnout." },
              { step: "2", title: "Domluvíme rozvrh", desc: "Ozveme se vám s návrhem perfektního lektora a domluvíme termín první lekce." },
              { step: "3", title: "Začnete mluvit", desc: "Připojíte se na online lekci a rovnou začnete konverzovat." },
            ].map((item, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-16 h-16 mx-auto bg-primary text-primary-foreground text-2xl font-bold rounded-full flex items-center justify-center mb-6 shadow-lg shadow-primary/30 border-4 border-white">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-16">Co chcete studovat?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Francouzština", path: "/francouzstina", color: "from-blue-500 to-blue-600", emoji: "🇫🇷" },
              { name: "Španělština", path: "/spanelstina", color: "from-orange-400 to-red-500", emoji: "🇪🇸" },
              { name: "Angličtina", path: "/anglictina", color: "from-indigo-500 to-blue-600", emoji: "🇬🇧" },
            ].map((lang) => (
              <Link key={lang.name} href={lang.path} className="block group">
                <div className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${lang.color}`}></div>
                  <div className="text-6xl mb-6">{lang.emoji}</div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{lang.name}</h3>
                  <p className="text-primary font-medium flex items-center justify-center gap-1">
                    Zjistit více <ArrowRight className="w-4 h-4" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white">Naši úspěšní studenti</h2>
            <p className="text-lg text-white/60">Důkaz místo slibů. Takhle měníme lidem životy.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Marie N." 
              course="Francouzština" 
              text="Učila jsem se francouzsky roky, ale bála jsem se promluvit. Díky Ecole Family jsem po 3 měsících jela do Paříže a dokázala si sama objednat jídlo a povídat si s místními."
              delay={0.1}
            />
            <TestimonialCard 
              name="Tomáš K." 
              course="Španělština" 
              text="Dostal jsem nabídku práce v Barceloně, ale neuměl jsem slovo španělsky. Intenzivní 1-on-1 lekce byly záchrana. Lektor byl skvělý a zaměřil se přesně na oborovou slovní zásobu."
              delay={0.2}
            />
            <TestimonialCard 
              name="Lucie V." 
              course="Angličtina" 
              text="Potřebovala jsem se připravit na důležitý pracovní pohovor v angličtině. S lektorkou jsme nasimulovaly těžké otázky. Byla jsem pak mnohem jistější a práci jsem dostala!"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* PRICING & CONTACT */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/30 rounded-bl-[100px] -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-4xl font-display font-bold mb-6">Investice do vaší budoucnosti</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Nabízíme férové ceny za prémiovou kvalitu. Všechny lekce jsou 1-on-1, trvají plných 60 minut a probíhají online s certifikovanými lektory.
              </p>
              
              <div className="bg-card p-8 rounded-3xl border-2 border-primary/20 shadow-lg mb-8">
                <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Běžná lekce</div>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-display font-bold">od 590 Kč</span>
                  <span className="text-muted-foreground font-medium">/ 60 minut</span>
                </div>
                <ul className="space-y-3 mt-6">
                  <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="w-5 h-5 text-primary" /> Plně individuální přístup</li>
                  <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="w-5 h-5 text-primary" /> Flexibilní storno do 24 hodin</li>
                  <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="w-5 h-5 text-primary" /> Materiály v ceně kurzu</li>
                </ul>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-purple-400/10 blur-2xl rounded-[3rem] -z-10"></div>
              <ContactForm />
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
