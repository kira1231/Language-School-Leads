export interface WhoForSegment {
  icon: string;
  title: string;
  desc: string;
}

export const WHO_FOR_DATA: Record<string, WhoForSegment[]> = {
  anglictina: [
    {
      icon: "💼",
      title: "Kariéra a pracovní pohovory",
      desc: "Chcete uspět na pohovoru v mezinárodní firmě nebo mluvit na schůzkách bez stresu? Naladíme vás přesně na reálné situace z vaší práce.",
    },
    {
      icon: "📧",
      title: "Práce v anglickém prostředí",
      desc: "E-maily, prezentace, telefonáty. Budeme trénovat situace, které zažíváte každý týden — ne učebnicové dialogy.",
    },
    {
      icon: "✈️",
      title: "Cestování a volný čas",
      desc: "Chcete se v cizině cítit jako doma, ne přežívat z frázovníku? Angličtina pro cestování je o sebejistotě, ne o gramatice.",
    },
    {
      icon: "🎓",
      title: "Studium a zkoušky",
      desc: "Připravujete se na IELTS, TOEFL nebo studujete v angličtině? Cílená příprava se lektorem je efektivnější než jakýkoli testovací kurz.",
    },
    {
      icon: "🌍",
      title: "Relokace do anglicky mluvící země",
      desc: "Stěhujete se do Velké Británie, USA nebo Austrálie? Pomůžeme vám překonat jazykový šok dřív, než nastane.",
    },
    {
      icon: "🔄",
      title: "Návrat po pauze",
      desc: "Angličtinu jste uměli, ale přestali. Stačí pár lekcí, aby se vše vrátilo — a tentokrát na vyšší úrovni.",
    },
  ],
  francouzstina: [
    {
      icon: "🗼",
      title: "Výlet do Francie nebo Belgie",
      desc: "Rezervace hotelu, objednávka v kavárně, ptaní se na cestu. Bez slovníku a bez studu. Francouzi ocení každý pokus.",
    },
    {
      icon: "🏡",
      title: "Přestěhování do Francie nebo Québecu",
      desc: "Administrativa, sousedé, nový zaměstnavatel. Francouzština pro skutečný každodenní život, ne pro turistu.",
    },
    {
      icon: "🤝",
      title: "Kariéra v mezinárodní firmě",
      desc: "Jednání, e-maily, prezentace ve francouzštině. Působíte profesionálně a bez váhání — to se cení.",
    },
    {
      icon: "🎬",
      title: "Kultura, literatura a film",
      desc: "Rozumět francouzskému humoru, chápat nuance v textu, sledovat filmy bez titulků. Jazyk jako klíč ke kultuře.",
    },
    {
      icon: "📋",
      title: "Zkouška DELF nebo DALF",
      desc: "Systematická příprava na certifikát s lektorem, který zná strukturu zkoušek a ví, co přesně trénovat.",
    },
    {
      icon: "💛",
      title: "Životní sen",
      desc: "Vždy jste chtěli mluvit francouzsky. Není lepší chvíle než teď — s individuálním přístupem to jde rychleji, než čekáte.",
    },
  ],
  spanelstina: [
    {
      icon: "🌞",
      title: "Cestování po Španělsku",
      desc: "Mluvit s místními, chápat vtipy, cítit se vítáni — ne přehlíženi jako turista. Španělština mění celou dovolenou.",
    },
    {
      icon: "🌎",
      title: "Latinská Amerika",
      desc: "Mexiko, Kolumbie, Argentina. Španělština otevírá celý kontinent a všechny jeho kultury najednou.",
    },
    {
      icon: "🏠",
      title: "Přestěhování za prací nebo za sluncem",
      desc: "Španělština pro život v cizině — úřady, pronájem, sousedé, pracovní prostředí. Ne jen dovolenkový fráze.",
    },
    {
      icon: "📊",
      title: "Práce a byznys",
      desc: "Jednání se španělsky mluvícími partnery, profesionální e-maily, obchodní prezentace. Španělský trh je obrovský.",
    },
    {
      icon: "💬",
      title: "Plynulá každodenní konverzace",
      desc: "Přestat přemýšlet, začít mluvit. Španělština, kde slova přicházejí samy — to je cíl každé naší lekce.",
    },
    {
      icon: "❤️",
      title: "Španělština pro radost",
      desc: "Prostě proto, že je krásná, živá a baví vás. Motivace je nejlepší základ — a my ji udržíme nahoře.",
    },
  ],
  nemcina: [
    {
      icon: "🏭",
      title: "Práce v Německu nebo Rakousku",
      desc: "Porady, e-maily, prezentace. Profesionální němčina pro pracovní prostředí — s důrazem na vaše reálné situace.",
    },
    {
      icon: "👨‍👩‍👧",
      title: "Přestěhování s rodinou",
      desc: "Škola pro děti, úřady, pronájem bytu. Němčina pro první rok v zahraničí je jiný jazyk než ten ze školy.",
    },
    {
      icon: "📈",
      title: "Kariérní posun a rekvalifikace",
      desc: "Chcete pracovat v německy mluvící zemi, ale němčina vás brzdí? Přesně na to jsme tady.",
    },
    {
      icon: "🤝",
      title: "Byznys a obchod",
      desc: "Komunikace s německými partnery nebo zákazníky na úrovni, která buduje důvěru. Ne jen přeživší domluva.",
    },
    {
      icon: "🛒",
      title: "Každodenní komunikace",
      desc: "Nakupování, lékař, sousedé, úřady. Praktická němčina, která vás odblokuje v reálném životě.",
    },
    {
      icon: "🌱",
      title: "Začínám od nuly",
      desc: "Nikdy jste německy nemluvili, ale chcete začít. Výborný moment — správný lektor vás posune rychleji, než čekáte.",
    },
  ],
  italstina: [
    {
      icon: "☀️",
      title: "Dovolená a cestování v Itálii",
      desc: "Říct víc než 'un caffè, per favore'. Skutečně si popovídat, smát se, cítit se vítáni — ne jen přežít jako turista.",
    },
    {
      icon: "🍷",
      title: "Italská kultura a gastronomie",
      desc: "Chápat jídelní lístek, mluvit o víně, rozumět tradicím. Italština vás pustí k italskému životu zevnitř.",
    },
    {
      icon: "🏛️",
      title: "Stěhování do Itálie",
      desc: "Administrativa, pronájem, sousedé, každodenní realita. Italština pro život v Itálii, ne pro turismus.",
    },
    {
      icon: "💼",
      title: "Práce nebo studium v Itálii",
      desc: "Profesionální komunikace, e-maily, prezentace. Italský pracovní trh ocení kandidáta, který mluví jejich jazykem.",
    },
    {
      icon: "🌹",
      title: "Životní styl a romantika",
      desc: "Italština je jazyk pohodového žití, dobrého jídla a krásných momentů. Naučte se ji tak, jak se opravdu mluví.",
    },
    {
      icon: "💛",
      title: "Italština pro radost",
      desc: "Protože vás fascinuje, protože jste do Itálie zamilovaní — nebo prostě proto, že je krásná. To je dost.",
    },
  ],
};

export const BENEFITS_DATA: Record<string, string> = {
  anglictina:
    "Skupinové kurzy fungují na gramatiku. Ale skutečná angličtina se naučí mluvením — s okamžitou zpětnou vazbou. Ve skupině mluvíte pár minut za hodinu. U nás mluvíte celou hodinu a každá chyba se řeší hned, ne ignoruje nebo přeskočí.",
  francouzstina:
    "Francouzská gramatika je pověstně náročná. Ve skupinovém kurzu nestíháte a hodiny letí. V individuální lekci jdeme přesně vaším tempem — věnujeme celou hodinu jen vám, vašim chybám a vašim cílům. Žádný zbytečný čas navíc.",
  spanelstina:
    "Španělština se učí mluvením — a to je přesně to, co u nás děláte. Žádné pasivní poslouchání, žádné gramatické tabulky naprázdno. Mluvíte od první minuty a chyby bereme jako součást procesu, ne jako selhání.",
  nemcina:
    "Němčina vyžaduje systematický přístup, ale neznamená to hodiny suché gramatiky. U nás každé pravidlo ihned aplikujete v reálné větě. Logika němčiny dává smysl, jakmile ji vidíte v kontextu — a to je přesně to, co trénujeme.",
  italstina:
    "Italština chce být mluvená nahlas, s gesty a emocemi. V individuální lekci vás lektor neopouští, nespěchá, nepřeskakuje věci, které jste nepochopili. Mluvíte celou hodinu — a to je přesně to, co funguje.",
};
