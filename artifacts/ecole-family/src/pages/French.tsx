import CourseTemplate from "@/components/CourseTemplate";
import TestimonialCard from "@/components/TestimonialCard";

export default function French() {
  return (
    <CourseTemplate
      language="french"
      emoji="🇫🇷"
      title="Kurzy francouzštiny online – mluvte plynně za týdny"
      subtitle="Objevte krásu francouzštiny bez nudných učebnic. Naše 1-on-1 lekce vás rozmluví, ať už začínáte od nuly nebo se chcete posunout výš."
      whoIsItFor={[
        "Úplní začátečníci, kteří chtějí dobrý start",
        "Mírně pokročilí, kteří se zasekli na gramatice a neumí ji použít",
        "Milovníci Francie, kteří chtějí cestovat a objevovat místní kulturu",
        "Profesionálové, kteří potřebují francouzštinu pro kariérní růst",
      ]}
      results={[
        "Sebevědomí v každodenních konverzacích (restaurace, hotel, orientace)",
        "Rozšíření praktické slovní zásoby a lepší výslovnost",
        "Porozumění rodilým mluvčím i v normálním tempu řeči",
        "Konec stresu a strachu z chyb v konverzaci",
      ]}
      pricing="590 - 790 Kč"
      testimonials={
        <>
          <TestimonialCard 
            name="Marie N." 
            course="Francouzština pro začátečníky" 
            text="Učila jsem se francouzsky roky, ale bála jsem se promluvit. Díky Ecole Family jsem po 3 měsících jela do Paříže a dokázala si sama objednat jídlo a povídat si s místními."
          />
          <TestimonialCard 
            name="Klára S." 
            course="Francouzština - konverzace" 
            text="Miluji styl výuky. Lektorka Sylvie je úžasná, trpělivá a celá hodina je jen o mluvení. Úplně jsem zapomněla, že se učím."
          />
          <TestimonialCard 
            name="Petr D." 
            course="Francouzština pro práci" 
            text="Potřeboval jsem se rychle naučit základy kvůli firmě z Lyonu. Přístup lektora byl velmi profesionální a praktický."
          />
        </>
      }
    />
  );
}
