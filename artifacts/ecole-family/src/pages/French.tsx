import CourseTemplate from "@/components/CourseTemplate";
import { WA_MESSAGES } from "@/config";

export default function French() {
  return (
    <CourseTemplate
      lang="Francouzština"
      langGenitive="francouzštiny"
      pageId="francouzstina"
      whatsappMessage={WA_MESSAGES.french}
      title="Kurzy francouzštiny online – individuální lekce francouzštiny | Écôle Family"
      metaDesc="Online kurzy francouzštiny 1 na 1. Individuální přístup, flexibilní rozvrh. Zkušební lekce 490 Kč."
      h1="Kurzy francouzštiny online – individuální lekce francouzštiny"
      intro="Francouzština je jazyk kultury, Paříže a kariéry. Ať už se chystáte na výlet nebo chcete studovat ve Francii, začněte správně s našimi individuálními lekcemi zaměřenými na konverzaci."
    />
  );
}
