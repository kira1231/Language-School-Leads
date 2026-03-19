import CourseTemplate from "@/components/CourseTemplate";
import TestimonialCard from "@/components/TestimonialCard";

export default function English() {
  return (
    <CourseTemplate
      language="english"
      emoji="🇬🇧"
      title="Kurzy angličtiny online – angličtina pro skutečný život"
      subtitle="Přestaňte řešit předpřítomný čas a začněte mluvit sebevědomě na callech i na dovolené. Učíme angličtinu tak, jak se opravdu používá."
      whoIsItFor={[
        "Věční začátečníci, kteří potřebují rozmluvit",
        "Profesionálové připravující se na pracovní pohovor",
        "Manažeři, kteří potřebují plynule prezentovat online",
        "Studenti připravující se na cestu do zahraničí",
      ]}
      results={[
        "Dokonalá příprava na anglické pohovory a meetingy",
        "Konec bloků a zadrhávání při hledání slovíček",
        "Výrazně lepší a sebevědomější výslovnost",
        "Schopnost argumentovat a vyjadřovat své myšlenky",
      ]}
      pricing="590 - 890 Kč"
      testimonials={
        <>
          <TestimonialCard 
            name="Lucie V." 
            course="Business English" 
            text="Potřebovala jsem se připravit na důležitý pracovní pohovor v angličtině. S lektorkou jsme nasimulovaly těžké otázky. Byla jsem pak mnohem jistější a práci jsem dostala!"
          />
          <TestimonialCard 
            name="David H." 
            course="Angličtina pro IT" 
            text="Měl jsem blok mluvit před kolegy ze zahraničí. Trénink prezentací 1-on-1 mě neskutečně posunul dopředu."
          />
          <TestimonialCard 
            name="Jana M." 
            course="Konverzační angličtina" 
            text="Skvělý přístup, hodina vždy uteče jako voda a my probereme spoustu zajímavých témat. Tohle není učení, tohle je radost."
          />
        </>
      }
    />
  );
}
