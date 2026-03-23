import CourseTemplate from "@/components/CourseTemplate";
import { WA_MESSAGES } from "@/config";

export default function German() {
  return (
    <CourseTemplate
      lang="Němčina"
      langGenitive="němčiny"
      pageId="nemcina"
      whatsappMessage={WA_MESSAGES.german}
      title="Kurzy němčiny online – individuální lekce němčiny | Écôle Family"
      metaDesc="Online kurzy němčiny 1 na 1. Němčina pro práci, relokaci i každodenní komunikaci. Zkušební lekce 490 Kč."
      h1="Kurzy němčiny online – individuální lekce němčiny"
      intro="Němčina má pověst složitého jazyka plného pravidel. S dobrým lektorem, který vám vysvětlí logiku gramatiky, je ale zvládnutelná mnohem rychleji, než čekáte."
      whoForItems={[
        "Práce v Německu a Rakousku",
        "Relokace s rodinou",
        "Byznys a obchod",
        "Základy domluvy"
      ]}
      testimonialIndices={[2, 1, 4]}
    />
  );
}
