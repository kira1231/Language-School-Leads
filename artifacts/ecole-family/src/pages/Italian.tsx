import CourseTemplate from "@/components/CourseTemplate";
import { WA_MESSAGES } from "@/config";

export default function Italian() {
  return (
    <CourseTemplate
      lang="Italština"
      langGenitive="italštiny"
      pageId="italstina"
      whatsappMessage={WA_MESSAGES.italian}
      title="Kurzy italštiny online – individuální lekce italštiny | Écôle Family"
      metaDesc="Online kurzy italštiny 1 na 1. Naučte se italsky pro cestování, kulturu i každodenní život. Zkušební lekce 490 Kč."
      h1="Kurzy italštiny online – individuální lekce italštiny"
      intro="Italština je jazyk, který se chce mluvit nahlas a s gesty. Je krásná, rytmická a pro Čechy překvapivě přívětivá. Učte se s lektorem, který vás nakazí motivací."
      whoForItems={[
        "Cestování a dovolená v Itálii",
        "Italská kultura a gastronomie",
        "Splnění životního snu",
        "Relokace za teplem"
      ]}
      testimonialIndices={[5, 0, 3]}
    />
  );
}
