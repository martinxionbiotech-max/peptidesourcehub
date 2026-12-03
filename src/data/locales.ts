export type LocaleCode = "de" | "fr" | "it" | "es";

export interface LocaleContent {
  code: LocaleCode;
  label: string;
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  nav: { products: string; about: string; quality: string; contact: string };
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    primary: string;
    secondary: string;
  };
  trust: string[];
  intro: {
    heading: string;
    paragraphs: string[];
  };
  categories: {
    heading: string;
    intro: string;
    items: { name: string; note: string; href: string }[];
  };
  quality: {
    heading: string;
    paragraphs: string[];
  };
  process: {
    heading: string;
    intro: string;
    steps: { title: string; text: string }[];
  };
  faq: {
    heading: string;
    items: { q: string; a: string }[];
  };
  cta: { heading: string; text: string; button: string };
  footer: { blurb: string; note: string };
}

export const LOCALES: Record<LocaleCode, LocaleContent> = {
  de: {
    code: "de",
    label: "Deutsch",
    htmlLang: "de",
    metaTitle: "Forschungspeptide im Großhandel",
    metaDescription:
      "Forschungspeptide und HGH-Kits für Labore, Distributoren und Private-Label-Projekte. Chargenbezogene COA, dokumentierte Spezifikationen und Versand ab Shenzhen.",
    nav: {
      products: "Produkte",
      about: "Unternehmen",
      quality: "Qualität",
      contact: "Kontakt",
    },
    hero: {
      eyebrow: "B2B-Forschungssortiment aus Shenzhen",
      title: "Forschungspeptide für Labore, Distributoren und Private Label",
      intro:
        "Ein Katalog für Einkaufsteams, die Spezifikationen prüfen, Chargen vergleichen und Dokumente ablegen müssen. Keine austauschbaren Produktzeilen, sondern nachvollziehbare Angaben zu Identität, Reinheit, Konfiguration und Lieferung.",
      primary: "Sortiment ansehen",
      secondary: "Angebot anfragen",
    },
    trust: ["≥99 % HPLC-Routine", "COA pro Charge", "Versand ab Shenzhen", "OEM und Private Label"],
    intro: {
      heading: "Ein Sortiment, das sich prüfen lässt",
      paragraphs: [
        "Die Produktseiten sind als technische Datenblätter aufgebaut: CAS-Nummer, Sequenz, Molekulargewicht, Reinheitskriterium, Erscheinungsbild und Lagerung stehen zusammen mit der verfügbaren Kit-Konfiguration. So lässt sich vor der Anfrage klären, ob Material, Packungsgröße und Dokumentation zum geplanten Forschungsvorhaben passen.",
        "Peptides Source Hub arbeitet für Forschungs- und B2B-Kunden. Die Texte beschreiben keine Behandlungsempfehlungen und keine klinischen Ergebnisse. Im Mittelpunkt stehen Chargenidentität, analytische Prüfung und eine Lieferkette, die sich gegenüber dem Einkauf belegen lässt.",
      ],
    },
    categories: {
      heading: "Sechs Forschungsbereiche",
      intro:
        "Die Kategorien sind nach Forschungsfeld sortiert, nicht nach Marketingbegriffen. Jede Kategorie führt zu den einzelnen Spezifikationen und Konfigurationen.",
      items: [
        { name: "Metabolische Forschung", note: "GLP-1- und verwandte Stoffwechselpeptide", href: "/products/metabolic/" },
        { name: "Heilung und Regeneration", note: "Gewebereparatur und Reparaturmodelle", href: "/products/healing-recovery/" },
        { name: "Kosmetik und Haut", note: "Dermatologische und kosmetische Forschung", href: "/products/cosmetic-skin/" },
        { name: "Muskelwachstum", note: "GH-/IGF-1-Achse und anabole Forschung", href: "/products/muscle-growth/" },
        { name: "Nootropika und Anti-Aging", note: "Kognitive und Longevity-Forschung", href: "/products/nootropic-anti-aging/" },
        { name: "Spezialstacks", note: "Vorkonfektionierte Forschungskombinationen", href: "/products/specialty-stacks/" },
      ],
    },
    quality: {
      heading: "Dokumentation vor Versprechen",
      paragraphs: [
        "Eine Reinheitsangabe ist nur so gut wie die Methode, die dahintersteht. Deshalb nennt die Dokumentation das HPLC-Kriterium, die Identitätsprüfung und die Chargenbezeichnung. Wo eine Angabe nicht belegt ist, wird sie nicht als Tatsache ausgegeben.",
        "Für Einkauf und Labor zählt die Kette: Bestellposition, Kit-Konfiguration, Chargenblatt und Messergebnis müssen zusammenpassen. Diese Kette ist wichtiger als ein einzelner Spitzenwert auf einer Produktseite.",
      ],
    },
    process: {
      heading: "Vom Bedarf zur Charge",
      intro:
        "Der Ablauf ist bewusst nüchtern: erst Spezifikation, dann Verfügbarkeit, dann Dokumente und Versand. So entstehen keine Angebote auf Basis ungeklärter Packungsgrößen.",
      steps: [
        { title: "1. Spezifikation klären", text: "Produkt, Konfiguration, Menge und Zielmarkt nennen. Wir gleichen die Anfrage mit der veröffentlichten Spezifikation ab." },
        { title: "2. Dokumente prüfen", text: "COA, Chargennummer und Prüfparameter vor der Bestellung prüfen. Unklare Angaben werden als offene Punkte markiert." },
        { title: "3. Versand abstimmen", text: "Verpackung, Versandweg und voraussichtliche Bearbeitungszeit werden bestätigt, bevor die Ware die Produktion verlässt." },
      ],
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        { q: "Sind die Produkte für den menschlichen Gebrauch bestimmt?", a: "Nein. Das Sortiment ist ausschließlich für die laborgebundene Forschung bestimmt. Die Produktseiten und die Research-Use-Only-Hinweise gelten auch für alle Kit-Konfigurationen." },
        { q: "Welche Dokumente gehören zu einer Charge?", a: "Die verfügbare Dokumentation ist produkt- und chargenabhängig. Typische Felder sind HPLC-Reinheit, Identitätsprüfung, Erscheinungsbild, Chargennummer und Lagerhinweise. Der genaue Umfang steht auf der jeweiligen Produktseite." },
        { q: "Können wir Packungsgrößen oder Etiketten anpassen?", a: "Für geeignete Projekte sind OEM- und Private-Label-Konfigurationen möglich. Spezifikation, Mindestmenge und Etikett werden vor der Produktion schriftlich bestätigt." },
      ],
    },
    cta: {
      heading: "Eine belastbare Anfrage beginnt mit einer klaren Spezifikation",
      text: "Nennen Sie Produkt, Konfiguration, Menge und Zielmarkt. Wir prüfen die Angaben gegen die veröffentlichte Spezifikation und melden offene Punkte zurück.",
      button: "Angebot anfordern",
    },
    footer: {
      blurb: "Forschungspeptide und HGH-Kits für Labore und Distributoren. Dokumentierte Spezifikationen, chargenbezogene Prüfung und weltweiter B2B-Versand.",
      note: "Nur für Laborforschung. Nicht für menschlichen oder veterinärmedizinischen Gebrauch, Diagnose, Behandlung oder kosmetische Anwendung.",
    },
  },
  fr: {
    code: "fr",
    label: "Français",
    htmlLang: "fr",
    metaTitle: "Peptides de recherche en gros",
    metaDescription:
      "Peptides de recherche et kits HGH pour laboratoires et distributeurs. COA par lot, spécifications documentées et expédition depuis Shenzhen.",
    nav: {
      products: "Produits",
      about: "Entreprise",
      quality: "Qualité",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Approvisionnement B2B depuis Shenzhen",
      title: "Peptides de recherche pour laboratoires, distributeurs et marques privées",
      intro:
        "Un catalogue conçu pour les équipes d’achat qui comparent des spécifications, vérifient des lots et doivent conserver des documents. Chaque fiche est un dossier technique : identité, pureté, configuration et conditions d’expédition.",
      primary: "Voir le catalogue",
      secondary: "Demander un devis",
    },
    trust: ["≥99 % HPLC", "COA par lot", "Expédition depuis Shenzhen", "OEM et marque privée"],
    intro: {
      heading: "Un catalogue qui se vérifie",
      paragraphs: [
        "Les fiches produit sont construites comme des dossiers techniques : numéro CAS, séquence, masse moléculaire, critère de pureté, aspect et stockage figurent à côté de la configuration disponible. L’acheteur peut donc vérifier la cohérence entre le matériau, le conditionnement et la documentation avant toute demande.",
        "Peptides Source Hub s’adresse aux laboratoires et aux acheteurs professionnels. Les textes ne présentent ni protocole de traitement ni résultat clinique. Le travail porte sur l’identité du lot, le contrôle analytique et une chaîne d’approvisionnement traçable.",
      ],
    },
    categories: {
      heading: "Six domaines de recherche",
      intro:
        "Les catégories suivent le domaine scientifique, pas les slogans commerciaux. Chaque famille renvoie aux spécifications et aux configurations disponibles.",
      items: [
        { name: "Recherche métabolique", note: "Peptides GLP-1 et axes métaboliques", href: "/products/metabolic/" },
        { name: "Réparation et régénération", note: "Modèles de réparation tissulaire", href: "/products/healing-recovery/" },
        { name: "Cosmétique et peau", note: "Recherche dermatologique et cosmétique", href: "/products/cosmetic-skin/" },
        { name: "Croissance musculaire", note: "Axe GH/IGF-1 et recherche anabolique", href: "/products/muscle-growth/" },
        { name: "Nootropiques et anti-âge", note: "Recherche cognitive et longévité", href: "/products/nootropic-anti-aging/" },
        { name: "Stacks spécialisés", note: "Combinaisons de recherche préformulées", href: "/products/specialty-stacks/" },
      ],
    },
    quality: {
      heading: "La documentation avant les promesses",
      paragraphs: [
        "Une valeur de pureté ne vaut que par la méthode qui la produit. La fiche doit donc nommer le critère HPLC, le contrôle d’identité et le numéro de lot. Une donnée non étayée est présentée comme telle, pas comme un fait établi.",
        "Pour l’acheteur, la chaîne compte autant que le résultat : ligne de commande, configuration du kit, certificat du lot et résultat analytique doivent se répondre. C’est cette cohérence qui rend un catalogue utilisable, pas un chiffre isolé.",
      ],
    },
    process: {
      heading: "De la demande au lot",
      intro:
        "Le parcours est volontairement simple : spécification, disponibilité, documents, expédition. Une demande précise évite les devis construits sur une configuration floue.",
      steps: [
        { title: "1. Fixer la spécification", text: "Indiquer le produit, la configuration, la quantité et le marché de destination. Nous confrontons la demande à la fiche publiée." },
        { title: "2. Vérifier les documents", text: "Contrôler le COA, le numéro de lot et les paramètres analytiques avant la commande. Les points non résolus sont signalés." },
        { title: "3. Organiser l’expédition", text: "Confirmer le conditionnement, le mode d’expédition et le délai de traitement avant la sortie de production." },
      ],
    },
    faq: {
      heading: "Questions fréquentes",
      items: [
        { q: "Les produits sont-ils destinés à un usage humain ?", a: "Non. Le catalogue est réservé à la recherche en laboratoire. Les fiches produit et les mentions Research Use Only s’appliquent à toutes les configurations." },
        { q: "Quels documents accompagnent un lot ?", a: "La documentation dépend du produit et du lot. Les champs habituels sont la pureté HPLC, le contrôle d’identité, l’aspect, le numéro de lot et les conditions de stockage. Le détail figure sur la fiche concernée." },
        { q: "Pouvez-vous adapter le conditionnement ou l’étiquette ?", a: "Des configurations OEM et marque privée sont possibles pour certains projets. La spécification, la quantité minimale et l’étiquette sont confirmées par écrit avant production." },
      ],
    },
    cta: {
      heading: "Une demande fiable commence par une spécification claire",
      text: "Indiquez le produit, la configuration, la quantité et le marché de destination. Nous vérifions la demande par rapport à la fiche publiée et signalons les points ouverts.",
      button: "Demander un devis",
    },
    footer: {
      blurb: "Peptides de recherche et kits HGH pour laboratoires et distributeurs. Spécifications documentées, contrôle par lot et expédition B2B mondiale.",
      note: "Usage exclusivement destiné à la recherche en laboratoire. Ne pas utiliser chez l’humain ou l’animal, ni pour un diagnostic, un traitement ou une application cosmétique.",
    },
  },
  it: {
    code: "it",
    label: "Italiano",
    htmlLang: "it",
    metaTitle: "Peptidi di ricerca all’ingrosso",
    metaDescription:
      "Peptidi di ricerca e kit HGH per laboratori, distributori e progetti private label. COA per lotto, specifiche documentate e spedizioni da Shenzhen.",
    nav: {
      products: "Prodotti",
      about: "Azienda",
      quality: "Qualità",
      contact: "Contatti",
    },
    hero: {
      eyebrow: "Fornitura B2B da Shenzhen",
      title: "Peptidi di ricerca per laboratori, distributori e private label",
      intro:
        "Un catalogo pensato per chi acquista confrontando specifiche, verificando lotti e conservando documenti. Ogni scheda è un fascicolo tecnico: identità, purezza, configurazione e condizioni di spedizione.",
      primary: "Vedi il catalogo",
      secondary: "Richiedi un preventivo",
    },
    trust: ["≥99% HPLC", "COA per lotto", "Spedizione da Shenzhen", "OEM e private label"],
    intro: {
      heading: "Un catalogo che si può verificare",
      paragraphs: [
        "Le schede prodotto sono costruite come documenti tecnici: numero CAS, sequenza, peso molecolare, criterio di purezza, aspetto e conservazione sono affiancati alla configurazione disponibile. Prima della richiesta è quindi possibile controllare la coerenza tra materiale, formato e documentazione.",
        "Peptides Source Hub si rivolge a laboratori e acquirenti professionali. I testi non descrivono protocolli terapeutici né risultati clinici. Il punto è l’identità del lotto, il controllo analitico e una catena di fornitura tracciabile.",
      ],
    },
    categories: {
      heading: "Sei aree di ricerca",
      intro:
        "Le categorie seguono l’area scientifica, non le parole d’ordine commerciali. Ogni famiglia porta alle specifiche e alle configurazioni disponibili.",
      items: [
        { name: "Ricerca metabolica", note: "Peptidi GLP-1 e assi metabolici", href: "/products/metabolic/" },
        { name: "Riparazione e rigenerazione", note: "Modelli di riparazione tissutale", href: "/products/healing-recovery/" },
        { name: "Cosmetica e pelle", note: "Ricerca dermatologica e cosmetica", href: "/products/cosmetic-skin/" },
        { name: "Crescita muscolare", note: "Asse GH/IGF-1 e ricerca anabolica", href: "/products/muscle-growth/" },
        { name: "Nootropi e anti-età", note: "Ricerca cognitiva e longevità", href: "/products/nootropic-anti-aging/" },
        { name: "Stack speciali", note: "Combinazioni di ricerca preformulate", href: "/products/specialty-stacks/" },
      ],
    },
    quality: {
      heading: "La documentazione prima delle promesse",
      paragraphs: [
        "Un valore di purezza vale quanto il metodo che lo produce. Per questo la scheda deve indicare il criterio HPLC, il controllo d’identità e il numero di lotto. Un dato non dimostrato viene presentato come tale, non come un fatto acquisito.",
        "Per l’acquirente conta la catena completa: riga d’ordine, configurazione del kit, certificato del lotto e risultato analitico devono corrispondere. È questa coerenza che rende utile un catalogo, non un singolo numero.",
      ],
    },
    process: {
      heading: "Dalla richiesta al lotto",
      intro:
        "Il percorso è volutamente lineare: specifica, disponibilità, documenti, spedizione. Una richiesta precisa evita preventivi costruiti su configurazioni incerte.",
      steps: [
        { title: "1. Definire la specifica", text: "Indicare prodotto, configurazione, quantità e mercato di destinazione. Confrontiamo la richiesta con la scheda pubblicata." },
        { title: "2. Controllare i documenti", text: "Verificare COA, numero di lotto e parametri analitici prima dell’ordine. I punti aperti vengono segnalati." },
        { title: "3. Concordare la spedizione", text: "Confermare imballo, modalità di spedizione e tempi di gestione prima dell’uscita dalla produzione." },
      ],
    },
    faq: {
      heading: "Domande frequenti",
      items: [
        { q: "I prodotti sono destinati all’uso umano?", a: "No. Il catalogo è riservato alla ricerca di laboratorio. Le schede e le indicazioni Research Use Only valgono per tutte le configurazioni." },
        { q: "Quali documenti accompagnano un lotto?", a: "La documentazione dipende da prodotto e lotto. I campi usuali sono purezza HPLC, controllo d’identità, aspetto, numero di lotto e conservazione. Il dettaglio è indicato nella scheda." },
        { q: "È possibile personalizzare formato o etichetta?", a: "Per progetti idonei sono disponibili configurazioni OEM e private label. Specifica, quantità minima ed etichetta vengono confermate per iscritto prima della produzione." },
      ],
    },
    cta: {
      heading: "Una richiesta solida parte da una specifica chiara",
      text: "Indica prodotto, configurazione, quantità e mercato di destinazione. Verifichiamo la richiesta rispetto alla scheda pubblicata e segnaliamo i punti aperti.",
      button: "Richiedi un preventivo",
    },
    footer: {
      blurb: "Peptidi di ricerca e kit HGH per laboratori e distributori. Specifiche documentate, controllo per lotto e spedizioni B2B nel mondo.",
      note: "Solo per ricerca di laboratorio. Non per uso umano o veterinario, diagnosi, trattamento o applicazione cosmetica.",
    },
  },
  es: {
    code: "es",
    label: "Español",
    htmlLang: "es",
    metaTitle: "Péptidos de investigación al por mayor",
    metaDescription:
      "Péptidos de investigación y kits de HGH para laboratorios y distribuidores. COA por lote, especificaciones documentadas y envío desde Shenzhen.",
    nav: {
      products: "Productos",
      about: "Empresa",
      quality: "Calidad",
      contact: "Contacto",
    },
    hero: {
      eyebrow: "Suministro B2B desde Shenzhen",
      title: "Péptidos de investigación para laboratorios, distribuidores y marca privada",
      intro:
        "Un catálogo para equipos de compras que comparan especificaciones, revisan lotes y necesitan conservar documentos. Cada ficha funciona como un expediente técnico: identidad, pureza, configuración y condiciones de envío.",
      primary: "Ver el catálogo",
      secondary: "Solicitar cotización",
    },
    trust: ["≥99 % HPLC", "COA por lote", "Envío desde Shenzhen", "OEM y marca privada"],
    intro: {
      heading: "Un catálogo que se puede comprobar",
      paragraphs: [
        "Las fichas de producto están construidas como documentos técnicos: número CAS, secuencia, peso molecular, criterio de pureza, aspecto y conservación aparecen junto a la configuración disponible. Así se puede revisar la coherencia entre material, formato y documentación antes de solicitar una cotización.",
        "Peptides Source Hub trabaja con laboratorios y compradores profesionales. Los textos no presentan protocolos terapéuticos ni resultados clínicos. El foco está en la identidad del lote, el control analítico y una cadena de suministro trazable.",
      ],
    },
    categories: {
      heading: "Seis áreas de investigación",
      intro:
        "Las categorías siguen el área científica, no los eslóganes comerciales. Cada familia lleva a las especificaciones y configuraciones disponibles.",
      items: [
        { name: "Investigación metabólica", note: "Péptidos GLP-1 y ejes metabólicos", href: "/products/metabolic/" },
        { name: "Reparación y regeneración", note: "Modelos de reparación tisular", href: "/products/healing-recovery/" },
        { name: "Cosmética y piel", note: "Investigación dermatológica y cosmética", href: "/products/cosmetic-skin/" },
        { name: "Crecimiento muscular", note: "Eje GH/IGF-1 e investigación anabólica", href: "/products/muscle-growth/" },
        { name: "Nootrópicos y antienvejecimiento", note: "Investigación cognitiva y longevidad", href: "/products/nootropic-anti-aging/" },
        { name: "Mezclas especiales", note: "Combinaciones de investigación preformuladas", href: "/products/specialty-stacks/" },
      ],
    },
    quality: {
      heading: "La documentación antes que las promesas",
      paragraphs: [
        "Un valor de pureza vale lo que vale el método que lo produce. Por eso la ficha debe indicar el criterio de HPLC, la comprobación de identidad y el número de lote. Un dato no demostrado se presenta como tal, no como un hecho establecido.",
        "Para el comprador importa la cadena completa: línea de pedido, configuración del kit, certificado del lote y resultado analítico deben coincidir. Esa coherencia es lo que hace útil un catálogo, no una cifra aislada.",
      ],
    },
    process: {
      heading: "De la consulta al lote",
      intro:
        "El recorrido es deliberadamente sobrio: especificación, disponibilidad, documentos y envío. Una consulta precisa evita cotizaciones construidas sobre una configuración ambigua.",
      steps: [
        { title: "1. Fijar la especificación", text: "Indicar producto, configuración, cantidad y mercado de destino. Contrastamos la consulta con la ficha publicada." },
        { title: "2. Revisar los documentos", text: "Comprobar COA, número de lote y parámetros analíticos antes del pedido. Los puntos abiertos se señalan." },
        { title: "3. Coordinar el envío", text: "Confirmar embalaje, modalidad de envío y plazo de preparación antes de que la mercancía salga de producción." },
      ],
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        { q: "¿Los productos son para uso humano?", a: "No. El catálogo está reservado a la investigación de laboratorio. Las fichas y las indicaciones Research Use Only se aplican a todas las configuraciones." },
        { q: "¿Qué documentos acompañan a un lote?", a: "La documentación depende del producto y del lote. Los campos habituales son pureza HPLC, comprobación de identidad, aspecto, número de lote y conservación. El detalle aparece en la ficha correspondiente." },
        { q: "¿Se pueden adaptar el formato o la etiqueta?", a: "Para proyectos adecuados hay configuraciones OEM y de marca privada. La especificación, la cantidad mínima y la etiqueta se confirman por escrito antes de producir." },
      ],
    },
    cta: {
      heading: "Una consulta sólida empieza por una especificación clara",
      text: "Indica producto, configuración, cantidad y mercado de destino. Revisamos la consulta frente a la ficha publicada y devolvemos los puntos abiertos.",
      button: "Solicitar cotización",
    },
    footer: {
      blurb: "Péptidos de investigación y kits de HGH para laboratorios y distribuidores. Especificaciones documentadas, control por lote y envío B2B mundial.",
      note: "Solo para investigación de laboratorio. No para uso humano o veterinario, diagnóstico, tratamiento o aplicación cosmética.",
    },
  },
};

export const LOCALE_LIST = Object.values(LOCALES);
