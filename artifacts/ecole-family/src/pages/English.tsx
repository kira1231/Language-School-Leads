import CourseTemplate from "@/components/CourseTemplate";
import { WA_MESSAGES } from "@/config";

export default function English() {
  return (
    <CourseTemplate
      lang="Angličtina"
      langGenitive="angličtiny"
      pageId="anglictina"
      whatsappMessage={WA_MESSAGES.english}
      title="Kurzy angličtiny online – individuální lekce angličtiny | Écôle Family"
      metaDesc="Individuální online kurzy angličtiny 1 na 1. Pro práci, cestování i relokaci. Zkušební lekce 490 Kč / 60 min."
      h1="Kurzy angličtiny online – individuální lekce angličtiny"
      intro="Angličtina otevírá dveře k práci, cestování i každodenní komunikaci. Naše individuální lekce 1 na 1 vás dostanou tam, kde skupinový kurz nestačil. Přestaňte se bát promluvit."
      whoForItems={[
        "Pracovní pohovory",
        "Mezinárodní schůzky",
        "Cestování do zahraničí",
        "Studium v angličtině"
      ]}
      whyItems="Angličtina se naučí mluvením, ne čtením pouček. Ve skupině mluvíte maximálně 10% hodiny. U nás mluvíte celých 60 minut a lektor opravuje pouze vaše konkrétní chyby."
      testimonialIndices={[1, 4, 0]}
    />
  );
}
