import CourseTemplate from "@/components/CourseTemplate";
import TestimonialCard from "@/components/TestimonialCard";

export default function Spanish() {
  return (
    <CourseTemplate
      language="spanish"
      emoji="🇪🇸"
      title="Kurzy španělštiny online – začněte mluvit španělsky"
      subtitle="Temperamentní a praktická španělština online. Zažijte lekce plné energie, kde konverzace hraje hlavní roli."
      whoIsItFor={[
        "Cestovatelé plánující dovolenou ve Španělsku či Jižní Americe",
        "Digitální nomádi přesouvající se na Kanárské ostrovy nebo do Malagy",
        "Studenti, které nebaví klasická školní výuka",
        "Kdokoliv, kdo miluje španělskou kulturu a chce rozumět",
      ]}
      results={[
        "Schopnost přirozeně reagovat v reálných situacích",
        "Rychlé osvojení nejpoužívanějších frází a idiomů",
        "Odbourání bariéry z mluvení s rodilými mluvčími",
        "Jistota v používání minulých i budoucích časů v praxi",
      ]}
      pricing="590 - 750 Kč"
      testimonials={
        <>
          <TestimonialCard 
            name="Tomáš K." 
            course="Španělština pro nomády" 
            text="Dostal jsem nabídku práce v Barceloně, ale neuměl jsem slovo španělsky. Intenzivní 1-on-1 lekce byly záchrana. Lektor se zaměřil přesně na to, co jsem potřeboval."
          />
          <TestimonialCard 
            name="Eva R." 
            course="Španělština - začátečníci" 
            text="Španělština mě vždycky lákala, ale zkusila jsem to až s vámi. Nejlepší rozhodnutí! Je to hrozně zábavné a výsledky jsou vidět hned."
          />
          <TestimonialCard 
            name="Michal B." 
            course="Španělština - pokročilí" 
            text="Díky rodilému mluvčímu jsem si konečně srovnal výslovnost a chytil ten správný španělský flow."
          />
        </>
      }
    />
  );
}
