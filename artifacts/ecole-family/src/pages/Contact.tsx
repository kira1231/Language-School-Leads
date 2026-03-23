import { useSEO } from "@/hooks/use-seo";
import LeadForm from "@/components/LeadForm";
import { getWhatsAppLink, WA_MESSAGES, CONTACT_EMAIL } from "@/config";
import { MessageCircle, Mail } from "lucide-react";

export default function Contact() {
  useSEO({
    title: "Kontakt – Écôle Family",
    description: "Napište nám. Nejrychlejší cesta je WhatsApp, nebo vyplňte krátký formulář a my se ozveme zpět."
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 pt-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">Napište nám</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Jsme tu pro vás. Rádi zodpovíme jakýkoliv dotaz ohledně výuky, lektorů nebo organizace času.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* WhatsApp CTA Card */}
          <div className="bg-[#25D366]/10 border border-[#25D366]/30 p-8 md:p-10 rounded-3xl text-center flex flex-col justify-center items-center group hover:bg-[#25D366]/15 transition-colors duration-300">
            <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-white fill-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Nejrychlejší cesta</h2>
            <p className="text-muted-foreground mb-8">
              Napište nám přímo na WhatsApp. Běžně odpovídáme v řádu několika hodin.
            </p>
            <a 
              href={getWhatsAppLink(WA_MESSAGES.general)} 
              target="_blank" 
              rel="noopener"
              className="pill-button-whatsapp w-full justify-center"
            >
              Otevřít WhatsApp chat
            </a>
          </div>

          {/* Email Info Card */}
          <div className="bg-secondary p-8 md:p-10 rounded-3xl border border-border text-center flex flex-col justify-center items-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-border mb-6">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">E-mail</h2>
            <p className="text-muted-foreground mb-8">
              Preferujete klasický e-mail? Napište nám a my se vám ozveme zpět s návrhem postupu.
            </p>
            <a 
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-bold text-xl text-primary hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Máme se ozvat my vám?</h2>
            <p className="text-muted-foreground">Vyplňte jméno a e-mail nebo číslo na WhatsApp a do 24 hodin máte zprávu.</p>
          </div>
          
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-card border border-border/50 max-w-2xl mx-auto">
            <LeadForm language="obecná poptávka" page="kontakt" />
          </div>
        </div>
        
      </div>
    </div>
  );
}
