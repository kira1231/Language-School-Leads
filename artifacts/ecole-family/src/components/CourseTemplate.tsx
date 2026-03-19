import { Link } from "wouter";
import { CheckCircle2, ArrowRight } from "lucide-react";
import ContactForm from "./ContactForm";

interface CourseTemplateProps {
  language: string;
  title: string;
  emoji: string;
  subtitle: string;
  whoIsItFor: string[];
  results: string[];
  pricing: string;
  testimonials: React.ReactNode;
}

export default function CourseTemplate({
  language,
  title,
  emoji,
  subtitle,
  whoIsItFor,
  results,
  pricing,
  testimonials
}: CourseTemplateProps) {
  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Course Hero */}
      <section className="py-20 bg-secondary/40 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">{emoji}</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight mb-6">
            {title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            {subtitle}
          </p>
          <a 
            href="#kontakt" 
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-lg font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-200"
          >
            Mám zájem o lekce
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            <div>
              <h2 className="text-3xl font-display font-bold mb-8">Pro koho je kurz určen?</h2>
              <ul className="space-y-4">
                {whoIsItFor.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="text-lg text-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-3xl font-display font-bold mt-16 mb-8">Co získáte?</h2>
              <ul className="space-y-4">
                {results.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                    </div>
                    <span className="text-lg text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border p-8 md:p-10 rounded-3xl shadow-sm">
              <h3 className="text-2xl font-display font-bold mb-6">Formát a ceník</h3>
              
              <div className="space-y-6 mb-10">
                <div>
                  <h4 className="font-bold text-foreground mb-1">1-on-1 individuální výuka</h4>
                  <p className="text-muted-foreground">Plná pozornost lektora. Učíte se přesně svým tempem.</p>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">60 minut online</h4>
                  <p className="text-muted-foreground">Spojíte se přes Google Meet/Zoom odkudkoliv.</p>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Bez stresu</h4>
                  <p className="text-muted-foreground">Žádné známkování, žádná tréma ze spolužáků.</p>
                </div>
              </div>

              <div className="bg-secondary/50 p-6 rounded-2xl border border-primary/10">
                <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Cena za lekci</div>
                <div className="text-4xl font-display font-bold text-foreground mb-2">{pricing}</div>
                <p className="text-sm text-muted-foreground">Záleží na konkrétním lektorovi a pokročilosti.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials Injection */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">Co říkají naši studenti</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>

    </div>
  );
}
