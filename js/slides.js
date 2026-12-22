/* =========================================================
   CONTENU DE LA PRÉSENTATION
   C'est le seul fichier à modifier pour changer les textes.

   Une diapositive :
     id       ancre dans l'adresse (#sommaire), lettres, chiffres et tirets
     kicker   pastille et rubrique au-dessus du titre { mark, tone, label }
     title    titre de la diapositive
     rows     lignes de blocs ; chaque ligne : { cols, grow, end, blocks: [...] }
              cols = largeurs des colonnes, ex. "2fr 3fr" (égales par défaut)
     source   ligne de source en bas
     notes    notes d'orateur (touche N)

   Tons : "g" Gouvernance (rouge), "e" Environnement (vert),
          "s" Social (turquoise), "r" alerte (rouge foncé).
   Icônes : noms Font Awesome 6 (fontawesome.com/icons), sans le "fa-".
   Les types de blocs sont décrits dans README.md.
   ========================================================= */
window.DECK = {
  footer: "Romain Murier · CESI · Responsabilité éthique et sociétale du manager",

  slides: [
    {
      id: "couverture",
      layout: "cover",
      eyebrow: "Projet RSE · CESI",
      title: "Une entreprise à mission, vue par un développeur",
      subtitle: "La RSE au Crédit Agricole Normandie-Seine, lue avec les critères ESG",
      byline: ["Romain Murier · alternant développeur", "CESI · Responsabilité éthique et sociétale du manager"],
      notes: "Bonjour. Je suis alternant développeur au Crédit Agricole Normandie-Seine. Mon projet RSE analyse une entreprise devenue société à mission en 2024, et ce que je peux faire à mon échelle de développeur. Je le présente avec la grille ESG : environnement, social, gouvernance."
    },

    {
      id: "sommaire",
      kicker: { label: "Plan de l’exposé" },
      title: "Sommaire",
      rows: [
        { blocks: [{ type: "toc", items: [
          { mark: "1", title: "Introduction", text: "RSE, engagement citoyen, manager éthique" },
          { mark: "G", tone: "g", title: "Gouvernance", text: "Une entreprise à mission" },
          { mark: "E", tone: "e", title: "Environnement", text: "De l’entreprise à mon code" },
          { mark: "S", tone: "s", title: "Social", text: "Inclusion, jeunes et engagement" },
          { mark: "5", title: "Retour d’expérience", text: "Réussites, limites, pistes" },
          { mark: "6", title: "Compétences", text: "Ma posture de futur manager" }
        ] }] },
        { end: true, blocks: [{ type: "thread", text: "Fil conducteur : pour chaque critère, ce que fait l’entreprise, puis ce que je fais à mon échelle" }] }
      ],
      notes: "Après l’introduction, je traite la RSE avec les trois critères ESG. Pour chacun, je montre d’abord ce que fait l’entreprise, puis ce que je fais moi-même. Je termine par mon retour d’expérience et les compétences acquises."
    },

    {
      id: "notions",
      kicker: { mark: "1", label: "Introduction" },
      title: "Trois notions pour cadrer le projet",
      rows: [
        { blocks: [
          { type: "card", icon: "earth-europe", title: "RSE", text: "Intégrer les enjeux sociaux, environnementaux et éthiques dans son activité, au-delà de la loi.", ref: "Commission européenne (2011), norme ISO 26000" },
          { type: "card", icon: "handshake-angle", title: "Engagement citoyen", text: "Agir pour l’intérêt général : bénévolat, mécénat, solidarité avec son territoire." },
          { type: "card", icon: "user-tie", title: "Manager éthique", text: "Décider en pesant l’impact sur les personnes et la société, et montrer l’exemple." }
        ] },
        { blocks: [{ type: "esg", title: "Ma grille de lecture : ESG", note: "Dans « RSE », le E veut dire « Entreprises »", pills: [
          { mark: "E", tone: "e", label: "Environnement" },
          { mark: "S", tone: "s", label: "Social" },
          { mark: "G", tone: "g", label: "Gouvernance" }
        ] }] }
      ],
      notes: "La RSE, c’est la prise en compte volontaire des enjeux sociaux, environnementaux et éthiques. L’engagement citoyen, c’est agir pour l’intérêt général. Le manager éthique décide en pesant l’impact de ses choix et montre l’exemple. Pour structurer l’analyse, j’utilise les critères ESG. Attention au sigle : dans RSE, le E veut dire Entreprises."
    },

    {
      id: "entreprise",
      kicker: { mark: "1", label: "Introduction · contexte" },
      title: "Le Crédit Agricole Normandie-Seine",
      rows: [
        { blocks: [
          { type: "stat", value: "1 878", text: "salariés en équivalent temps plein, fin 2025" },
          { type: "stat", value: "115", text: "agences en Seine-Maritime et dans l’Eure" },
          { type: "stat", value: "64 %", text: "de femmes parmi les salariés" },
          { type: "stat", value: "2", text: "sites administratifs : Bois-Guillaume et Évreux" }
        ] },
        { blocks: [{ type: "card", style: "deep", icon: "code", tone: "e", title: "Mon poste : alternant développeur", text: "En interne à la caisse régionale. Les sites et applications clients sont gérés au niveau national, pas par mon équipe." }] }
      ],
      source: "Sources : rapport financier annuel 2025 (p. 69 et 93) ; L’Union agricole, mai 2026",
      notes: "La caisse régionale couvre la Seine-Maritime et l’Eure, avec environ 1 900 salariés et 115 agences. Une vingtaine d’agences ont fermé en 2025. Je suis alternant développeur en interne. Point important pour la suite : les sites clients sont gérés au niveau national, donc mes leviers se limitent à ce que je développe."
    },

    {
      id: "mission",
      kicker: { mark: "G", tone: "g", label: "Gouvernance" },
      title: "Une entreprise à mission depuis 2024",
      rows: [
        { cols: "2fr 3fr", grow: true, blocks: [
          { type: "quote", label: "Raison d’être", text: "« agir chaque jour […] dans l’intérêt de ses clients et de la société »", note: "Inscrite dans les statuts avec 5 objectifs de mission" },
          { type: "steps", items: [
            { title: "Juillet 2024", text: "Le statut de société à mission entre dans les statuts" },
            { title: "Comité de mission", text: "13 membres, internes et externes à l’entreprise" },
            { title: "2025", text: "5 réunions du comité, ateliers avec tous les salariés" },
            { title: "Fin 2025", text: "Avis favorable de l’organisme tiers indépendant" }
          ] }
        ] }
      ],
      source: "Source : rapport financier annuel 2025, p. 15 et rapport sur le gouvernement d’entreprise",
      notes: "Depuis juillet 2024, la caisse est société à mission : sa raison d’être et cinq objectifs sont inscrits dans ses statuts. Un comité de mission de 13 membres suit leur mise en œuvre ; il s’est réuni cinq fois en 2025. La mission a été présentée à tous les salariés lors d’ateliers. Fin 2025, un organisme tiers indépendant a confirmé que les objectifs étaient respectés."
    },

    {
      id: "objectifs",
      kicker: { mark: "G", tone: "g", label: "Gouvernance" },
      title: "Cinq objectifs et leurs résultats 2025",
      rows: [
        { blocks: [{ type: "table", head: ["Objectif de mission", "Résultat 2025"], rows: [
          ["Accueillir tous les clients", "97,7 % des habitants à moins de 15 minutes d’un point de service"],
          ["Développer l’économie du territoire", "26 % du résultat réinvesti localement, près de 900 projets locaux soutenus"],
          ["Agir pour l’égalité des chances", "243 jeunes en stage ou alternance, pour un objectif de 180"],
          ["Favoriser l’épanouissement des salariés", "Lancement du mécénat de compétences et du mentorat"],
          ["Accompagner les transitions", "4 989 clients conseillés, parc photovoltaïque à Évreux"]
        ] }] }
      ],
      source: "Source : rapport financier annuel 2025, rapport sur le gouvernement d’entreprise",
      notes: "Voici les cinq objectifs et un résultat marquant pour chacun en 2025. Le plus parlant pour l’égalité des chances : 243 jeunes accueillis, au-delà de l’objectif de 180. Pour les salariés, l’année a vu le lancement du mécénat de compétences, sur lequel je reviendrai avec un regard critique."
    },

    {
      id: "donnees",
      kicker: { mark: "G", tone: "g", label: "Gouvernance · à mon échelle" },
      title: "À mon échelle : protéger les données",
      rows: [
        { blocks: [
          { type: "card", icon: "lock", tone: "g", title: "Ce que fait mon équipe", items: [
            "Des requêtes limitées au strict minimum",
            "Seules les données nécessaires sont demandées",
            "Un principe du RGPD : la minimisation des données"
          ] },
          { type: "rows", title: "Pourquoi c’est de la RSE", items: [
            { mark: "G", tone: "g", text: "Conformité et maîtrise des risques" },
            { mark: "S", tone: "s", text: "Respect de la vie privée des clients" },
            { mark: "E", tone: "e", text: "Moins de données traitées, moins de ressources consommées" }
          ] }
        ] },
        { end: true, blocks: [{ type: "thread", text: "Un geste déjà en place, que je relie aux trois critères ESG" }] }
      ],
      notes: "À mon niveau, mon équipe limite déjà les requêtes au strict minimum, ce qu’impose le RGPD avec le principe de minimisation des données. Ce geste coche les trois cases ESG : la conformité pour la gouvernance, la vie privée des clients pour le social, et moins de ressources consommées pour l’environnement."
    },

    {
      id: "emissions",
      kicker: { mark: "E", tone: "e", label: "Environnement" },
      title: "Émissions directes : −42 % en un an",
      rows: [
        { cols: "5fr 6fr", blocks: [
          { type: "chart", title: "Émissions directes (scope 1), en tCO2e", bars: [
            { label: "2024", value: 752 },
            { label: "2025", value: 437, tone: "e" }
          ] },
          { type: "rows", center: true, items: [
            { icon: "fire-flame-simple", tone: "e", value: "−37,5 %", text: "de gaz par rapport à 2024" },
            { icon: "car-side", tone: "e", value: "63 sur 122", text: "véhicules de la flotte sont électriques" },
            { icon: "users", tone: "e", value: "1 022", text: "trajets en covoiturage, 4,8 t de CO2 évitées" }
          ] }
        ] }
      ],
      source: "À noter : l’électricité augmente de 10,25 %, surtout à cause des bornes de recharge. Source : rapport 2025, p. 53 et 59",
      notes: "Côté environnement, les émissions directes de la caisse passent de 752 à 437 tonnes équivalent CO2, soit une baisse d’environ 42 %. La consommation de gaz recule fortement, la moitié de la flotte est électrique et le covoiturage a démarré. Seul point en hausse : l’électricité, surtout à cause des bornes de recharge."
    },

    {
      id: "code-sobre",
      kicker: { mark: "E", tone: "e", label: "Environnement · à mon échelle" },
      title: "À mon échelle : un code plus sobre",
      rows: [
        { blocks: [
          { type: "rows", title: "Le cadre du Groupe", items: [
            { icon: "leaf", tone: "e", text: "Le Groupe encourage l’écoconception du numérique (rapport, p. 52)" },
            { icon: "laptop", tone: "e", text: "Les ordinateurs de la caisse sont gardés 5 ans au lieu de 4 (p. 54)" }
          ] },
          { type: "rows", title: "Mes actions", items: [
            { icon: "database", text: "Requêtes réduites au strict minimum, déjà en place" },
            { icon: "broom", text: "Ménage dans mes mails, fichiers et environnements de test" },
            { icon: "code", text: "Traitements et journaux allégés dans mon code" }
          ] }
        ] },
        { end: true, blocks: [{ type: "todo", label: "Mes mesures", text: "[__ Go supprimés] · temps de traitement : [__ s avant → __ s après]" }] }
      ],
      notes: "Le Groupe encourage l’écoconception et la caisse garde ses ordinateurs un an de plus. À mon échelle, je réduis les requêtes, je fais le ménage dans mes données et j’allège mes traitements. Avant l’oral : remplacer les crochets de l’encadré « Mes mesures » par les chiffres réellement mesurés, ou supprimer l’encadré."
    },

    {
      id: "inclusion",
      kicker: { mark: "S", tone: "s", label: "Social" },
      title: "Inclusion : des progrès mesurables",
      rows: [
        { cols: "5fr 6fr", blocks: [
          { type: "chart", title: "Jeunes en stage ou alternance, 2025", bars: [
            { label: "Objectif", value: 180 },
            { label: "Réalisé", value: 243, tone: "s" }
          ] },
          { type: "tiles", items: [
            { value: "5,23 %", text: "de salariés en situation de handicap (4,31 % en 2024)" },
            { value: "93/100", text: "à l’index égalité femmes-hommes (2024)" },
            { value: "6,66 %", text: "d’absentéisme (8,58 % en 2024)" },
            { value: "5 jours", text: "de mécénat de compétences par an et par salarié" }
          ] }
        ] }
      ],
      source: "Source : rapport financier annuel 2025, p. 76, 81, 95 et 98 ; rapport sur le gouvernement d’entreprise",
      notes: "Sur le social, plusieurs indicateurs progressent : 243 jeunes accueillis pour un objectif de 180, une part de salariés en situation de handicap en hausse, un bon index d’égalité et un absentéisme en baisse. Chaque salarié peut aussi donner 5 jours par an à une association, sur son temps de travail."
    },

    {
      id: "critique",
      kicker: { mark: "S", tone: "s", label: "Social · regard critique" },
      title: "Un climat social sous tension",
      rows: [
        { cols: "2fr 3fr", blocks: [
          { type: "alert", value: "45 %", text: "de salariés en grève au débrayage du 22 janvier 2026, selon les syndicats", cite: "France 3 Normandie, janvier 2026" },
          { type: "rows", center: true, items: [
            { icon: "triangle-exclamation", tone: "r", text: "Écart de rémunération femmes-hommes : 11,02 %" },
            { icon: "triangle-exclamation", tone: "r", text: "Top management : 2 femmes sur 9" },
            { icon: "triangle-exclamation", tone: "r", text: "Mécénat de compétences : 267 h en près d’un an, environ 0,4 % du temps possible (estimation)" }
          ], thread: "La mission fixe un cap ; l’adhésion des salariés reste un enjeu" }
        ] }
      ],
      source: "Sources : rapport 2025, p. 92 et 99 ; publication LinkedIn de la caisse, début 2026",
      notes: "Un regard critique est nécessaire. En janvier 2026, selon les syndicats, 45 % des salariés ont débrayé ; la presse évoque des hausses de salaire jugées insuffisantes et des réorganisations. L’écart de rémunération femmes-hommes reste de 11 %, le top management compte 2 femmes sur 9, et le mécénat de compétences reste peu utilisé : 267 heures, environ 0,4 % du temps disponible selon mon estimation à 7 heures par jour. Être société à mission ne règle pas tout."
    },

    {
      id: "accessibilite",
      kicker: { mark: "S", tone: "s", label: "Social · à mon échelle" },
      title: "À mon échelle : un numérique accessible",
      rows: [
        { cols: "2fr 3fr", blocks: [
          { type: "card", style: "deep", icon: "universal-access", tone: "s", title: "Une obligation depuis 2025", text: "Depuis le 28 juin 2025, les services bancaires en ligne doivent être accessibles aux personnes handicapées (directive européenne)." },
          { type: "rows", grid: true, title: "Pour une personne aveugle", items: [
            { icon: "volume-high", tone: "s", text: "Compatibilité avec les lecteurs d’écran" },
            { icon: "image", tone: "s", text: "Textes alternatifs pour les images" },
            { icon: "keyboard", tone: "s", text: "Navigation complète au clavier" },
            { icon: "list-ol", tone: "s", text: "Titres et ordre de lecture logiques" }
          ], thread: "Les sites clients sont gérés au niveau national : j’applique ces règles dans ce que je développe." }
        ] }
      ],
      source: "Source : Mon Parcours Handicap et DGCCRF, directive européenne sur l’accessibilité",
      notes: "Le social, c’est aussi l’inclusion des clients. Depuis juin 2025, une directive européenne impose aux services bancaires en ligne d’être accessibles. Pour une personne aveugle, cela veut dire un site lisible par un lecteur d’écran, des textes alternatifs, une navigation au clavier et une structure logique. Les sites clients sont gérés au national, donc j’applique ces règles dans ce que je développe moi-même."
    },

    {
      id: "retour-experience",
      kicker: { mark: "5", label: "Retour d’expérience" },
      title: "Réussites, limites, pistes",
      rows: [
        { blocks: [
          { type: "card", icon: "circle-check", tone: "e", title: "Réussites", items: [
            "État des lieux complet de l’entreprise",
            "Lien concret entre mon métier et la RSE",
            "Actions personnelles mesurables"
          ] },
          { type: "card", icon: "triangle-exclamation", tone: "r", title: "Limites", items: [
            "Alternant : peu de leviers sur l’équipe",
            "Une grande structure, longue à faire évoluer",
            "Sites clients gérés au national"
          ] },
          { type: "card", icon: "lightbulb", tone: "s", title: "Pistes", items: [
            "Proposer un atelier facultatif (Fresque du Numérique)",
            "Participer au Digital Cleanup Day",
            "Utiliser le mécénat de compétences"
          ] }
        ] }
      ],
      notes: "Réussites : un état des lieux complet et un lien concret avec mon métier. Limites : en tant qu’alternant, je ne peux rien imposer, l’entreprise est grande et les sites clients ne dépendent pas de mon équipe. Pistes : avec plus de marge, je proposerais un atelier facultatif comme la Fresque du Numérique, une participation au Digital Cleanup Day ou l’utilisation du mécénat de compétences."
    },

    {
      id: "competences",
      kicker: { mark: "6", label: "Compétences" },
      title: "Ce que je retiens comme futur manager",
      rows: [
        { blocks: [
          { type: "rows", title: "Compétences acquises", items: [
            { icon: "chart-line", text: "Analyser un rapport de durabilité" },
            { icon: "code", text: "Relier un enjeu RSE à un métier technique" },
            { icon: "magnifying-glass", text: "Garder un regard critique et nuancé" },
            { icon: "bullseye", text: "Structurer et présenter un projet" }
          ] },
          { type: "card", style: "deep", title: "Ma posture de manager éthique", checks: [
            "Montrer l’exemple avant de demander",
            "Proposer sans imposer",
            "Mesurer pour progresser"
          ] }
        ] }
      ],
      notes: "Ce projet m’a appris à lire un rapport de durabilité, à relier la RSE à mon métier technique et à garder un regard critique. Comme futur manager, je retiens trois principes : montrer l’exemple, proposer sans imposer, et mesurer pour progresser."
    },

    {
      id: "conclusion",
      layout: "cover",
      eyebrow: "Conclusion",
      title: "Une mission fixe un cap, à chacun de la décliner",
      subtitle: "Merci. Des questions ?",
      notes: "Pour conclure : le statut de société à mission donne un cap à toute l’entreprise, et chacun peut le décliner à son niveau, même un alternant développeur. Merci de votre attention, je suis prêt pour vos questions."
    },

    {
      id: "sources",
      kicker: { label: "Bibliographie" },
      title: "Sources",
      rows: [
        { blocks: [{ type: "links", items: [
          { text: "Crédit Agricole Normandie-Seine, rapport financier annuel 2025, avec le rapport de durabilité" },
          { text: "France 3 Normandie, article sur le débrayage du 22 janvier 2026", url: "https://france3-regions.franceinfo.fr/normandie/seine-maritime/rouen/un-mouvement-de-greve-inedit-au-credit-agricole-pourquoi-les-salaries-ont-ete-nombreux-a-debrayer-ce-jeudi-3286368.html" },
          { text: "Mon Parcours Handicap, entrée en vigueur de la directive européenne sur l’accessibilité, 2025", url: "https://www.monparcourshandicap.gouv.fr/actualite/accessibilite-numerique-et-handicap-entree-en-vigueur-de-leaa" },
          { text: "L’Union agricole, article sur les agences et le mécénat de la caisse, mai 2026", url: "https://www.union-agricole.fr/le-ca-normandie-seine-amplifie-ses-accompagnements" },
          { text: "Publication LinkedIn sur le mécénat de compétences (267 h), début 2026", url: "https://www.linkedin.com/in/nicolas-lemarchand/" },
          { text: "Commission européenne (2011), définition de la RSE ; norme ISO 26000" }
        ] }] }
      ],
      notes: "Les liens s’ouvrent dans un nouvel onglet."
    }
  ]
};
