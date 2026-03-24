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
    />
  );
}
