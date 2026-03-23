import CourseTemplate from "@/components/CourseTemplate";
import { WA_MESSAGES } from "@/config";

export default function Spanish() {
  return (
    <CourseTemplate
      lang="Španělština"
      langGenitive="španělštiny"
      pageId="spanelstina"
      whatsappMessage={WA_MESSAGES.spanish}
      title="Kurzy španělštiny online – individuální lekce španělštiny | Écôle Family"
      metaDesc="Individuální online kurzy španělštiny. Mluvte španělsky s jistotou a elánem. Zkušební lekce 490 Kč / 60 min."
      h1="Kurzy španělštiny online – individuální lekce španělštiny"
      intro="Španělština je melodická, živá a jeden z nejrozšířenějších jazyků světa. Je překvapivě dobře naučitelná. Začněte mluvit španělsky dřív, než si myslíte."
      whoForItems={[
        "Cestování do Španělska",
        "Výlety po Latinské Americe",
        "Stěhování a relokace",
        "Čistá radost z jazyka"
      ]}
      testimonialIndices={[3, 2, 5]}
    />
  );
}
