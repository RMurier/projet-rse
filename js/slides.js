/* =========================================================
   CONTENU DE LA PRÉSENTATION
   C'est le seul fichier à modifier pour changer les textes.

   Une diapositive :
     id       ancre dans l'adresse (#sommaire), lettres, chiffres et tirets
     kicker   pastille et rubrique au-dessus du titre { mark, tone, label }
     title    titre de la diapositive
     rows     lignes de blocs ; chaque ligne : { cols, grow, end, mid, blocks: [...] }
              cols = largeurs des colonnes, ex. "2fr 3fr" (égales par défaut)
     source   ligne de source en bas
     notes    notes d'orateur (touche N)

   Tons : "g" Gouvernance (rouge), "e" Environnement (vert),
          "s" Social (turquoise), "r" alerte (rouge foncé).
   Icônes : noms Font Awesome 6 (fontawesome.com/icons), sans le "fa-".
   Les types de blocs sont décrits dans README.md.
   ========================================================= */
window.DECK = {
  footer: "Romain Murier · CESI · Projet RSE",

  slides: [
    {
      id: "couverture",
      layout: "cover",
      eyebrow: "Projet RSE · CESI",
      title: "Une entreprise à mission, vue par un développeur",
      subtitle: "La RSE au Crédit Agricole Normandie-Seine, lue avec les critères ESG",
      byline: ["Romain Murier", "Alternant développeur au Crédit Agricole Normandie-Seine"],
      notes: "Bonjour. Je suis alternant développeur au Crédit Agricole Normandie-Seine. Mon projet porte sur la RSE de mon entreprise, devenue société à mission en 2024, et sur ce que je peux faire à mon échelle de développeur. Je le présente avec la grille ESG : gouvernance, environnement et social."
    },

    {
      id: "sommaire",
      kicker: { label: "Plan de l’exposé" },
      title: "Sommaire",
      rows: [
        { cols: "3fr 2fr", grow: true, mid: true, blocks: [
          { type: "toc", group: "Les trois critères ESG", items: [
            { num: "1", title: "Introduction", text: "La RSE, l’entreprise et mon poste" },
            { num: "2", tone: "g", tag: "G", group: true, title: "Gouvernance", text: "Une entreprise à mission et ses objectifs" },
            { num: "3", tone: "e", tag: "E", group: true, title: "Environnement", text: "De l’entreprise à mon code" },
            { num: "4", tone: "s", tag: "S", group: true, title: "Social", text: "Inclusion, mécénat, accessibilité" },
            { num: "5", title: "Bilan", text: "Axes de progrès et retour d’expérience" },
            { num: "6", title: "Compétences", text: "Ce que je retiens pour la suite" }
          ] },
          { type: "card", style: "deep", icon: "route", tone: "s", title: "Fil conducteur", text: "Pour chaque critère : ce que fait l’entreprise, puis, quand c’est possible, ce que je fais à mon échelle de développeur." }
        ] }
      ],
      notes: "Le plan est en six parties. Après l’introduction, je traite la RSE avec les trois critères ESG, en commençant par la gouvernance, puis l’environnement et le social. Pour chacun, je montre ce que fait l’entreprise, puis ce que je fais moi-même quand j’ai un levier. Je termine par un bilan et les compétences que je retiens."
    },

    {
      id: "notions",
      kicker: { mark: "1", label: "Introduction" },
      title: "Trois notions pour cadrer le projet",
      rows: [
        { blocks: [
          { type: "card", icon: "earth-europe", title: "RSE", text: "Intégrer les enjeux sociaux, environnementaux et éthiques dans son activité, au-delà de la loi.", ref: "Commission européenne (2011), norme ISO 26000" },
          { type: "card", icon: "handshake-angle", title: "Engagement citoyen", text: "Agir pour l’intérêt général : bénévolat, mécénat, solidarité avec son territoire." },
          { type: "card", icon: "scale-balanced", title: "Éthique professionnelle", text: "Agir de façon responsable dans son propre travail : respecter les personnes, les données et les ressources." }
        ] },
        { blocks: [{ type: "esg", title: "Ma grille de lecture : ESG", note: "Dans « RSE », le E veut dire « Entreprises »", pills: [
          { mark: "E", tone: "e", label: "Environnement" },
          { mark: "S", tone: "s", label: "Social" },
          { mark: "G", tone: "g", label: "Gouvernance" }
        ] }] }
      ],
      notes: "La RSE, c’est la prise en compte volontaire des enjeux sociaux, environnementaux et éthiques. L’engagement citoyen, c’est agir pour l’intérêt général. L’éthique professionnelle, c’est la façon dont chacun applique ces principes dans son propre travail, même sans pouvoir de décision : c’est mon cas. Pour structurer l’analyse, j’utilise les critères ESG. Attention au sigle : dans RSE, le E veut dire Entreprises."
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
        { blocks: [{ type: "card", style: "deep", icon: "code", tone: "e", title: "Mon poste : alternant développeur", text: "Mon équipe développe les applications internes de la caisse, utilisées par les collaborateurs. Les sites et applications pour les clients sont gérés au niveau national." }] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; L’Union agricole, mai 2026",
      notes: "La caisse régionale couvre la Seine-Maritime et l’Eure, avec près de 1 900 salariés et 115 agences. Je suis alternant développeur : mon équipe développe les applications internes, celles qu’utilisent les collaborateurs de la caisse. Les sites et applications destinés aux clients sont gérés au niveau national, donc mes leviers se limitent à ce que nous développons en interne."
    },

    {
      id: "mission",
      kicker: { mark: "G", tone: "g", label: "Gouvernance" },
      title: "D’une banque mutualiste à une entreprise à mission",
      rows: [
        { cols: "2fr 3fr", grow: true, blocks: [
          { type: "quote", label: "Raison d’être de la caisse", text: "« agir chaque jour […] dans l’intérêt de ses clients et de la société »", note: "Inscrite dans les statuts, avec cinq objectifs de mission" },
          { type: "steps", items: [
            { title: "Depuis plus d’un siècle", text: "Une banque coopérative et mutualiste, ancrée dans l’Eure et la Seine-Maritime" },
            { title: "2019", text: "Le Groupe Crédit Agricole adopte sa raison d’être" },
            { title: "13 juin 2024", text: "L’assemblée générale vote le statut de société à mission" },
            { title: "8 juillet 2024", text: "Le statut est inscrit au registre du commerce" },
            { title: "2025", text: "Comité de mission de 13 membres, avis favorable d’un organisme indépendant" }
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; convocation à l’assemblée générale du 13 juin 2024",
      notes: "Les valeurs sont anciennes : la caisse est une banque coopérative et mutualiste depuis plus d’un siècle, et le Groupe a adopté sa raison d’être en 2019. Le statut juridique de société à mission, lui, date de 2024 : voté en assemblée générale le 13 juin, il figure au registre du commerce depuis le 8 juillet. Le rapport annuel explique que la raison d’être et cinq objectifs sont désormais écrits dans les statuts. Un comité de mission de 13 membres, internes et externes, suit leur mise en œuvre : il s’est réuni cinq fois en 2025. Fin 2025, un organisme tiers indépendant a confirmé que la mission était bien exécutée."
    },

    {
      id: "objectifs",
      kicker: { mark: "G", tone: "g", label: "Gouvernance" },
      title: "Cinq objectifs et leurs résultats 2025",
      rows: [
        { blocks: [{ type: "table", head: ["Objectif de mission", "Résultat 2025"], rows: [
          ["Accueillir tous les clients", "97,7 % des habitants à moins de 15 minutes d’un point de service"],
          ["Développer l’économie du territoire", "26 % du résultat réinvesti sur le territoire"],
          ["Agir pour l’égalité des chances", "243 jeunes en stage ou alternance, pour un objectif de 180"],
          ["Favoriser l’épanouissement des salariés et des élus", "Lancement du mécénat de compétences et du mentorat"],
          ["Accompagner les transitions énergétique et environnementale", "4 989 clients accompagnés par un conseiller sur leur transition"]
        ] }] }
      ],
      source: "Source : rapport annuel 2025 de la caisse, bilan de la mission",
      notes: "Voici les cinq objectifs inscrits dans les statuts, avec un résultat marquant pour chacun, tel que le rapport annuel le présente. Le plus parlant pour l’égalité des chances : 243 jeunes accueillis, au-delà de l’objectif de 180. Pour la transition, il s’agit des clients que les conseillers accompagnent dans leurs propres projets, par exemple la rénovation de leur logement. Je détaille ensuite deux objectifs avec des exemples : le développement du territoire et le mécénat."
    },

    {
      id: "territoire",
      kicker: { mark: "G", tone: "g", label: "Gouvernance · objectif 2" },
      title: "26 % du résultat réinvesti : des exemples",
      rows: [
        { blocks: [
          { type: "card", icon: "rocket", tone: "g", title: "Village by CA Rouen", text: "Un accélérateur de jeunes entreprises : 9 nouvelles en 2025, 72 depuis sa création." },
          { type: "card", icon: "industry", tone: "g", title: "Entreprises normandes", text: "17 entreprises soutenues depuis 2021, pour 100 M€. Par exemple, une usine capable de recycler jusqu’à 15 000 tonnes de PVC par an." }
        ] },
        { blocks: [
          { type: "card", icon: "building", tone: "g", title: "Immobilier", text: "Des résidences seniors à Mont-Saint-Aignan et Yvetot, des logements étudiants au Havre, des friches réhabilitées." },
          { type: "card", icon: "people-group", tone: "g", title: "Caisses locales", text: "Près de 900 projets locaux accompagnés en 2025, pour 1,2 M€." }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; La Gazette, février 2026 ; Rouen Normandy Invest, février 2026",
      notes: "Le deuxième objectif se traduit par le réinvestissement de 26 % du résultat sur le territoire. Concrètement : le Village by CA de Rouen accompagne des jeunes entreprises, 72 depuis sa création. Une filiale prend des participations dans des entreprises normandes, comme une usine de recyclage de PVC. Une autre filiale investit dans l’immobilier : résidences seniors, logements étudiants, friches réhabilitées. Enfin, les caisses locales, animées par des élus, ont soutenu près de 900 projets locaux en 2025."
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
            { mark: "S", tone: "s", text: "Respect de la vie privée des clients et des collaborateurs" },
            { mark: "E", tone: "e", text: "Moins de données traitées, moins de ressources consommées" }
          ] }
        ] },
        { end: true, blocks: [{ type: "thread", text: "Un geste déjà en place, qui touche les trois critères ESG" }] }
      ],
      notes: "À mon niveau, mon équipe limite déjà les requêtes au strict minimum, comme le demande le RGPD avec le principe de minimisation des données. Ce geste touche les trois critères ESG : la conformité pour la gouvernance, la vie privée pour le social, et moins de ressources consommées pour l’environnement."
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
            { icon: "fire-flame-simple", tone: "e", value: "−37,5 %", text: "de gaz, et 7 chaudières remplacées par des pompes à chaleur" },
            { icon: "car-side", tone: "e", value: "63 sur 122", text: "véhicules de la flotte sont électriques" },
            { icon: "users", tone: "e", value: "1 022", text: "trajets en covoiturage, 4,8 t de CO2 évitées" }
          ] }
        ] }
      ],
      source: "Source : rapport annuel 2025 de la caisse, partie environnement",
      notes: "Côté environnement, le rapport annuel montre que les émissions directes de la caisse, c’est-à-dire le chauffage au gaz et le carburant de la flotte, passent de 752 à 437 tonnes équivalent CO2, soit une baisse d’environ 42 %. La consommation de gaz recule fortement, notamment parce que sept chaudières ont été remplacées par des pompes à chaleur. La moitié de la flotte est électrique et le covoiturage entre collègues a démarré."
    },

    {
      id: "energie",
      kicker: { mark: "E", tone: "e", label: "Environnement" },
      title: "Le parc photovoltaïque d’Évreux",
      rows: [
        { blocks: [
          { type: "stat", value: "1 400 m²", text: "d’ombrières photovoltaïques sur le parking du site d’Évreux" },
          { type: "stat", value: "Mai 2025", text: "mise en service, après des travaux lancés en 2024" },
          { type: "stat", value: "231 000 kWh", text: "produits pendant les 8 premiers mois" }
        ] },
        { grow: true, blocks: [
          { type: "card", icon: "bullseye", tone: "e", title: "À quoi il sert", items: [
            "Couvrir une partie des besoins en électricité du site d’Évreux et des agences proches",
            "Produire sur place une énergie renouvelable",
            "Un parking en béton drainant : l’eau de pluie s’infiltre, moins de risques d’inondation et d’îlots de chaleur"
          ] },
          { type: "card", style: "deep", icon: "plug", tone: "e", title: "Et l’électricité achetée ?", text: "Depuis 2018, un contrat EDF passé par le Groupe fournit une électricité 100 % verte, d’origine hydraulique française. Le gaz est couvert par une offre compensée carbone." }
        ] }
      ],
      source: "Source : rapport annuel 2025 de la caisse, partie environnement",
      notes: "Le parc photovoltaïque d’Évreux est un projet de la caisse pour ses propres bâtiments : des ombrières de panneaux solaires sur près de 1 400 mètres carrés de parking, mises en service en mai 2025. En huit mois, elles ont produit 231 000 kilowattheures, qui couvrent une partie des besoins du site d’Évreux et des agences voisines. Le parking a aussi été refait en béton drainant, qui laisse l’eau de pluie s’infiltrer. Pour l’électricité achetée, la caisse a depuis 2018 un contrat EDF 100 % vert, d’origine hydraulique française. À ne pas confondre avec les 4 989 clients conseillés : le parc réduit l’empreinte de la caisse elle-même, alors que le conseil aide les clients dans leur propre transition. Ce sont deux actions différentes du même objectif."
    },

    {
      id: "code-sobre",
      kicker: { mark: "E", tone: "e", label: "Environnement · à mon échelle" },
      title: "À mon échelle : un code plus sobre",
      rows: [
        { cols: "2fr 3fr", blocks: [
          { type: "rows", title: "Le cadre du Groupe", items: [
            { icon: "leaf", tone: "e", text: "Le Groupe encourage l’écoconception et la sobriété du numérique" },
            { icon: "laptop", tone: "e", text: "Les ordinateurs de la caisse sont gardés 5 ans au lieu de 4" }
          ] },
          { type: "rows", title: "Mes actions", items: [
            { icon: "database", text: "Des requêtes réduites au strict minimum" },
            { icon: "layer-group", text: "Beaucoup de cache, pour ne pas refaire des calculs inutiles" },
            { icon: "code", text: "Des traitements et des journaux allégés" },
            { icon: "broom", text: "Du ménage dans mes mails, fichiers et environnements de test" }
          ] }
        ] },
        { end: true, blocks: [{ type: "thread", text: "Un calcul évité, ce sont des serveurs moins sollicités et de l’électricité économisée" }] }
      ],
      notes: "Le Groupe encourage l’écoconception du numérique, et la caisse garde ses ordinateurs un an de plus. À mon échelle, dans les applications internes : nous réduisons les requêtes au strict minimum, et nous utilisons beaucoup de cache, c’est-à-dire que nous gardons en mémoire un résultat déjà calculé au lieu de le recalculer à chaque fois. J’allège aussi mes traitements et je fais le ménage dans mes données."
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
            { value: "93/100", text: "à l’index égalité femmes-hommes" },
            { value: "52 %", text: "de femmes parmi les jeunes cadres" },
            { value: "97,7 %", text: "des habitants à moins de 15 minutes d’un point de service" }
          ] }
        ] }
      ],
      source: "Source : rapport annuel 2025 de la caisse, partie sociale et bilan de la mission",
      notes: "Sur le social, le rapport montre plusieurs progrès : 243 jeunes accueillis en stage ou en alternance pour un objectif de 180, une part de salariés en situation de handicap en hausse, un bon index d’égalité femmes-hommes et une majorité de femmes parmi les jeunes cadres. Côté clients, presque tous les habitants ont un point de service à moins d’un quart d’heure."
    },

    {
      id: "mecenat",
      kicker: { mark: "S", tone: "s", label: "Social · engagement citoyen" },
      title: "Mécénat : des exemples concrets",
      rows: [
        { blocks: [
          { type: "stat", value: "1 %", text: "du résultat versé chaque année à un fonds de mécénat" },
          { type: "stat", value: "1,4 M€", text: "redistribués à 1 000 actions dans l’Eure et la Seine-Maritime" },
          { type: "stat", value: "≈ 200", text: "salariés inscrits au mécénat de compétences, environ 10 %" }
        ] },
        { grow: true, blocks: [
          { type: "card", icon: "hand-holding-heart", tone: "s", title: "Des actions soutenues", items: [
            "« Jeu, santé et match » : du sport adapté et gratuit pour des femmes suivies pour un cancer du sein",
            "La fondation FARM, pour l’agriculture et la ruralité dans le monde"
          ] },
          { type: "card", icon: "people-carry-box", tone: "s", title: "Des missions de salariés", items: [
            "La Cravate solidaire : coaching en image de personnes en réinsertion",
            "Secours catholique : un partenariat avec une salle de spectacle",
            "En fin de carrière : détachement à temps plein dans une association, salaire maintenu"
          ] }
        ] }
      ],
      source: "Sources : L’Union agricole, mai 2026 ; creditagricole.info, décembre 2025 et septembre 2026 ; rapport annuel 2025",
      notes: "Depuis le passage en société à mission, 1 % du résultat est versé chaque année à un fonds de mécénat : 1,4 million d’euros ont été redistribués à un millier d’actions sur les deux départements. Par exemple, le programme Jeu, santé et match, porté par le club de tennis de Mont-Saint-Aignan, propose du sport adapté et gratuit à des femmes suivies pour un cancer du sein. Depuis mai 2025, chaque salarié peut aussi donner cinq jours par an à une association, sur son temps de travail : près de 200 se sont inscrits. Une collègue coache par exemple des personnes en réinsertion avec La Cravate solidaire. En fin de carrière, on peut même être détaché à temps plein dans une association, jusqu’à trois ans avant la retraite."
    },

    {
      id: "accessibilite",
      kicker: { mark: "S", tone: "s", label: "Social · clients" },
      title: "Un numérique accessible, mis en place par le Groupe",
      rows: [
        { cols: "2fr 3fr", blocks: [
          { type: "card", style: "deep", icon: "universal-access", tone: "s", title: "Une obligation depuis 2025", text: "Depuis le 28 juin 2025, les services bancaires en ligne doivent être accessibles aux personnes handicapées. La caisse cite ses numéros d’appel, ses parcours digitaux et sa plateforme de sinistres." },
          { type: "rows", grid: true, title: "Ce que cela demande, par exemple pour une personne aveugle", items: [
            { icon: "volume-high", tone: "s", text: "Compatibilité avec les lecteurs d’écran" },
            { icon: "image", tone: "s", text: "Textes alternatifs pour les images" },
            { icon: "keyboard", tone: "s", text: "Navigation complète au clavier" },
            { icon: "list-ol", tone: "s", text: "Titres et ordre de lecture logiques" }
          ], thread: "Ce n’est pas mon équipe : le Groupe l’applique sur ses sites et applications publics." }
        ] }
      ],
      source: "Sources : Mon Parcours Handicap, directive européenne sur l’accessibilité ; rapport annuel 2025 de la caisse",
      notes: "Le social, c’est aussi l’inclusion des clients. Depuis juin 2025, une directive européenne impose aux services bancaires en ligne d’être accessibles. Le rapport annuel cite l’accessibilité des numéros d’appel, des parcours digitaux et de la plateforme de gestion des sinistres. Pour une personne aveugle, cela veut dire un site lisible par un lecteur d’écran, des textes alternatifs, une navigation au clavier et une structure logique. Ce n’est pas mon équipe qui le fait : c’est le Groupe qui le met en place sur les sites et applications publics."
    },

    {
      id: "progres",
      kicker: { mark: "5", label: "Bilan · regard critique" },
      title: "Des axes de progrès, identifiés par l’entreprise",
      rows: [
        { cols: "3fr 2fr", grow: true, mid: true, blocks: [
          { type: "rows", center: true, items: [
            { mark: "E", tone: "e", text: "Électricité en hausse d’environ 10 %, liée aux bornes de recharge de la flotte électrique" },
            { mark: "E", tone: "e", text: "28 chaudières au gaz restent à remplacer ; le site de Bois-Guillaume sera rénové en 2027" },
            { mark: "S", tone: "s", text: "Mécénat de compétences lancé en 2025 : environ 10 % des salariés inscrits, de la marge pour aller plus loin" },
            { mark: "G", tone: "g", text: "Ambition 2026 : mobiliser plus largement salariés et élus" }
          ] },
          { type: "card", style: "deep", icon: "binoculars", tone: "s", title: "Le rôle du comité de mission", text: "Il se décrit comme une « vigie critique » : il évalue les objectifs, les indicateurs et les actions, pour pousser l’entreprise à progresser." }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; creditagricole.info, décembre 2025",
      notes: "Pour garder un regard critique, j’ai retenu les axes de progrès que l’entreprise publie elle-même. L’électricité augmente, mais c’est la conséquence de l’électrification de la flotte. Il reste 28 chaudières au gaz, et la rénovation du siège est prévue pour 2027. Le mécénat de compétences est récent : environ un salarié sur dix est inscrit, il y a donc de la marge. Et le comité de mission fixe comme ambition pour 2026 de mobiliser plus largement. C’est justement son rôle de vigie : être société à mission, c’est accepter d’être évalué."
    },

    {
      id: "retour-experience",
      kicker: { mark: "5", label: "Bilan · retour d’expérience" },
      title: "Réussites, limites, pistes",
      rows: [
        { blocks: [
          { type: "card", icon: "circle-check", tone: "e", title: "Réussites", items: [
            "Un état des lieux complet de l’entreprise à mission",
            "Un lien concret entre mon métier et la RSE",
            "Des gestes déjà en place : données, requêtes, cache"
          ] },
          { type: "card", icon: "triangle-exclamation", tone: "r", title: "Limites", items: [
            "Alternant : je ne peux rien imposer à mon équipe",
            "Une grande structure, longue à faire évoluer",
            "Sites et applications clients gérés au national"
          ] },
          { type: "card", icon: "lightbulb", tone: "s", title: "Pistes", items: [
            "Proposer un atelier facultatif, comme la Fresque du Numérique",
            "Partager nos pratiques de sobriété avec d’autres équipes",
            "Utiliser mes 5 jours de mécénat de compétences"
          ] }
        ] }
      ],
      notes: "Réussites : un état des lieux complet de l’entreprise et un lien concret avec mon métier, avec des gestes déjà en place. Limites : en tant qu’alternant, je ne peux rien imposer, l’entreprise est grande et les sites clients ne dépendent pas de mon équipe. Pistes : proposer un atelier facultatif comme la Fresque du Numérique, partager nos pratiques de cache et de sobriété avec d’autres équipes, et utiliser moi-même le mécénat de compétences."
    },

    {
      id: "competences",
      kicker: { mark: "6", label: "Compétences" },
      title: "Ce que je retiens pour la suite",
      rows: [
        { blocks: [
          { type: "rows", title: "Compétences acquises", items: [
            { icon: "chart-line", text: "Analyser un rapport de durabilité" },
            { icon: "code", text: "Relier un enjeu RSE à un métier technique" },
            { icon: "magnifying-glass", text: "Garder un regard critique et nuancé" },
            { icon: "bullseye", text: "Structurer et présenter un projet" }
          ] },
          { type: "card", style: "deep", title: "Ma posture professionnelle", text: "Dans mes futurs postes de développeur, je garde trois réflexes :", checks: [
            "Appliquer à mon niveau avant de proposer aux autres",
            "Proposer sans imposer",
            "Choisir la solution la plus sobre quand elle suffit"
          ] }
        ] }
      ],
      notes: "Ce projet m’a appris à lire un rapport de durabilité, à relier la RSE à mon métier technique et à garder un regard nuancé. Pour la suite, dans mes futurs postes de développeur, je garde trois réflexes : appliquer à mon niveau avant de proposer aux autres, proposer sans imposer, et choisir la solution la plus sobre quand elle suffit."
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
          { text: "Crédit Agricole Normandie-Seine, rapport financier annuel 2025, avec le rapport de durabilité et le bilan de la mission" },
          { text: "Convocation à l’assemblée générale extraordinaire du 13 juin 2024 (statut de société à mission)", url: "https://rendementbourse.com/ccn-crcam-norm-seine/assemblee-generale" },
          { text: "L’Union agricole, « Le CA Normandie-Seine amplifie ses accompagnements », mai 2026", url: "https://www.union-agricole.fr/le-ca-normandie-seine-amplifie-ses-accompagnements" },
          { text: "La Gazette, soutien aux entreprises et projets locaux en 2025, février 2026", url: "https://www.lagazettefrance.fr/article/en-2025-le-credit-agricole-normandie-seine-a-poursuivi-son-soutien-aux-entreprises-et-projets-locaux" },
          { text: "Rouen Normandy Invest, projets de territoire de la caisse, février 2026", url: "https://www.rouennormandyinvest.com/actualites/a-rouen-le-credit-agricole-normandie-seine-accompagne-entreprises-et-projets-de-territoire/" },
          { text: "creditagricole.info, le mécénat de compétences au Crédit Agricole Normandie-Seine, décembre 2025", url: "https://www.creditagricole.info/articles/le-mecenat-de-competences-nouvel-outil-dengagement-au-credit-agricole-normandie-seine/" },
          { text: "creditagricole.info, « Jeu, santé et match », septembre 2026", url: "https://www.creditagricole.info/articles/jeu-sante-et-match-un-reel-soin-de-support-face-au-cancer-du-sein/" },
          { text: "Mon Parcours Handicap, entrée en vigueur de la directive européenne sur l’accessibilité, 2025", url: "https://www.monparcourshandicap.gouv.fr/actualite/accessibilite-numerique-et-handicap-entree-en-vigueur-de-leaa" },
          { text: "Commission européenne (2011), définition de la RSE ; norme ISO 26000" }
        ] }] }
      ],
      notes: "Les liens s’ouvrent dans un nouvel onglet."
    }
  ]
};
