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
      title: "Le Crédit Agricole Normandie-Seine, une entreprise à mission",
      subtitle: "Ce qu’elle fait pour l’environnement, les personnes et son territoire, et ce que j’applique à mon poste",
      byline: ["Romain Murier", "Alternant développeur au Crédit Agricole Normandie-Seine"],
      notes: "Bonjour. Je suis alternant développeur au Crédit Agricole Normandie-Seine. Mon projet porte sur la RSE de mon entreprise, devenue société à mission en 2024 : ce qu’elle fait pour l’environnement, pour les personnes et pour son territoire, et ce que j’applique moi-même à mon poste."
    },

    {
      id: "sommaire",
      kicker: { label: "Plan de l’exposé" },
      title: "Sommaire",
      rows: [
        { cols: "3fr 2fr", grow: true, mid: true, blocks: [
          { type: "toc", group: "Les trois critères ESG", items: [
            { num: "1", title: "Introduction", text: "La RSE, l’entreprise et mon poste" },
            { num: "2", tone: "g", tag: "G", group: true, title: "Gouvernance", text: "L’entreprise à mission : avant, après, objectifs" },
            { num: "3", tone: "e", tag: "E", group: true, title: "Environnement", text: "Bâtiments, mobilité, numérique et mon code" },
            { num: "4", tone: "s", tag: "S", group: true, title: "Social", text: "Inclusion, mécénat, accessibilité" },
            { num: "5", title: "Bilan", text: "Axes de progrès et retour d’expérience" },
            { num: "6", title: "Compétences", text: "Ce que je retiens pour la suite" }
          ] },
          { type: "card", style: "deep", icon: "route", tone: "s", title: "Fil conducteur", text: "Pour chaque critère : ce que fait l’entreprise, puis ce que j’applique à mon poste de développeur." }
        ] }
      ],
      notes: "Le plan est en six parties. Après l’introduction, je traite la RSE avec les trois critères ESG : la gouvernance, avec un avant-après du statut de société à mission, puis l’environnement et le social. Pour chacun, je montre ce que fait l’entreprise, puis ce que j’applique à mon poste. Je termine par un bilan et les compétences que je retiens."
    },

    {
      id: "rse",
      kicker: { mark: "1", label: "Introduction" },
      title: "La RSE, c’est quoi ?",
      rows: [
        { cols: "2fr 3fr", blocks: [
          { type: "card", style: "deep", icon: "earth-europe", tone: "e", title: "Responsabilité sociétale des entreprises", text: "Une entreprise répond des effets de son activité sur la société et sur l’environnement. Elle va au-delà de ce que la loi impose, avec ses parties prenantes.", ref: "D’après la Commission européenne (2011) et la norme ISO 26000" },
          { type: "rows", items: [
            { icon: "users", tone: "e", text: "Pour qui ? Les parties prenantes : salariés, clients, sociétaires, fournisseurs, territoire" },
            { icon: "layer-group", tone: "e", text: "Sur quoi ? L’environnement, le social et la façon dont l’entreprise est dirigée" },
            { icon: "file-lines", tone: "e", text: "Avec quelle transparence ? Les grandes entreprises publient un rapport de durabilité chaque année" },
            { icon: "handshake-angle", tone: "e", text: "Et l’engagement citoyen ? C’est agir pour l’intérêt général : mécénat, bénévolat, solidarité" }
          ] }
        ] },
        { blocks: [{ type: "esg", title: "Pour la mesurer : les critères ESG", note: "La RSE est la démarche ; l’ESG est la grille qui sert à l’évaluer", pills: [
          { mark: "E", tone: "e", label: "Environnement" },
          { mark: "S", tone: "s", label: "Social" },
          { mark: "G", tone: "g", label: "Gouvernance" }
        ] }] }
      ],
      notes: "La RSE, c’est la responsabilité d’une entreprise vis-à-vis des effets de son activité sur la société et l’environnement. Elle concerne toutes ses parties prenantes : salariés, clients, sociétaires, fournisseurs et territoire. C’est une démarche volontaire, mais encadrée : les grandes entreprises doivent publier chaque année un rapport de durabilité, c’est le cas de ma caisse. L’engagement citoyen en fait partie : agir pour l’intérêt général. Pour évaluer cette démarche, on utilise les critères ESG : environnement, social et gouvernance. La RSE est donc la démarche, l’ESG la grille de mesure. C’est cette grille que je suis dans mon plan."
    },

    {
      id: "entreprise",
      kicker: { mark: "1", label: "Introduction · contexte" },
      title: "Le Crédit Agricole Normandie-Seine",
      rows: [
        { blocks: [
          { type: "stat", value: "1 878", text: "salariés en équivalent temps plein, fin 2025" },
          { type: "stat", value: "115", text: "agences dans l’Eure et la Seine-Maritime" },
          { type: "stat", value: "64 %", text: "de femmes parmi les salariés" },
          { type: "stat", value: "2", text: "sites administratifs : Bois-Guillaume et Évreux" }
        ] },
        { cols: "3fr 2fr", grow: true, blocks: [
          { type: "card", icon: "venus-mars", tone: "s", title: "64 % de femmes : un atout", items: [
            "Plus que la moyenne des banques, environ 56 %",
            "Selon la caisse, un levier de performance, d’engagement et d’attractivité",
            "Loi Rixain : au moins 30 % de chaque sexe parmi les cadres dirigeants depuis 2026, 40 % en 2029"
          ] },
          { type: "card", style: "deep", icon: "code", tone: "e", title: "Mon poste : alternant développeur", text: "Mon équipe développe les applications internes de la caisse, utilisées par les collaborateurs au quotidien." }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; FBF, enquête emploi AFB 2026 ; ADP, loi Rixain",
      notes: "La caisse régionale couvre la Seine-Maritime et l’Eure, avec près de 1 900 salariés et 115 agences. 64 % des salariés sont des femmes, plus que la moyenne du secteur bancaire, qui tourne autour de 56 %. Le rapport annuel présente la mixité comme un levier de performance, d’engagement et d’attractivité. La loi pousse aussi dans ce sens : depuis mars 2026, la loi Rixain impose aux entreprises d’au moins 1 000 salariés 30 % de chaque sexe parmi leurs cadres dirigeants, puis 40 % en 2029. Je suis alternant développeur : mon équipe développe les applications internes, celles qu’utilisent les collaborateurs."
    },

    {
      id: "mission",
      kicker: { mark: "G", tone: "g", label: "Gouvernance" },
      title: "Une entreprise à mission, c’est quoi ?",
      rows: [
        { blocks: [{ type: "thread", text: "Raison d’être de la caisse, banque coopérative et mutualiste haut-normande : « agir chaque jour […] dans l’intérêt de ses clients et de la société »" }] },
        { cols: "3fr 2fr", grow: true, blocks: [
          { type: "rows", title: "Ses obligations (loi PACTE, 2019)", items: [
            { icon: "file-signature", tone: "g", text: "Une raison d’être et des objectifs sociaux et environnementaux écrits dans les statuts" },
            { icon: "people-group", tone: "g", text: "Un comité de mission, avec au moins un salarié, qui rend un rapport chaque année" },
            { icon: "magnifying-glass", tone: "g", text: "Une vérification par un organisme tiers indépendant, tous les deux ans" },
            { icon: "gavel", tone: "g", text: "Si les engagements ne sont pas tenus, un juge peut retirer la mention" }
          ] },
          { type: "card", style: "deep", icon: "compass", tone: "g", title: "Ce que cela apporte", items: [
            "Un cap commun : la caisse parle d’une « boussole de décision »",
            "Un engagement contrôlé de l’extérieur, donc plus crédible",
            "Aucun avantage fiscal : c’est un choix volontaire"
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; justice.fr et Bpifrance Création, la société à mission ; CMS Francis Lefebvre",
      notes: "La raison d’être de la caisse dit qu’en tant que banque coopérative et mutualiste haut-normande, elle s’engage à agir chaque jour sur son territoire dans l’intérêt de ses clients et de la société. Une société à mission, créée par la loi PACTE de 2019, doit inscrire cette raison d’être et des objectifs sociaux et environnementaux dans ses statuts. Elle doit avoir un comité de mission, avec au moins un salarié, qui présente un rapport chaque année. Un organisme tiers indépendant vérifie régulièrement que les objectifs sont tenus. Si ce n’est pas le cas, un juge peut lui retirer la mention. En échange, il n’y a aucun avantage fiscal : c’est un choix volontaire, qui donne un cap et rend l’engagement plus crédible."
    },

    {
      id: "avant-apres",
      kicker: { mark: "G", tone: "g", label: "Gouvernance" },
      title: "Avant et après le statut de société à mission",
      rows: [
        { grow: true, blocks: [
          { type: "card", icon: "clock-rotate-left", tone: "g", title: "Avant 2024", items: [
            "Une banque coopérative et mutualiste depuis plus d’un siècle",
            "2019 : le Groupe Crédit Agricole adopte sa raison d’être",
            "2022 : un plan de sobriété énergétique dans toutes les agences",
            "Une feuille de route RSE, les « Ambitions 2025 »"
          ] },
          { type: "card", style: "deep", icon: "flag", tone: "g", title: "Depuis 2024", items: [
            "13 juin 2024 : vote en assemblée générale ; 8 juillet : inscription au registre",
            "Raison d’être et 5 objectifs écrits dans les statuts",
            "Un comité de mission de 13 membres, réuni 5 fois en 2025",
            "Fin 2025 : avis favorable de l’organisme tiers indépendant",
            "1 % du résultat versé chaque année à un fonds de mécénat"
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; convocation à l’assemblée générale du 13 juin 2024 ; L’Union agricole, mai 2026",
      notes: "Avant 2024, la caisse avait déjà des valeurs mutualistes, une raison d’être de Groupe depuis 2019, un plan de sobriété depuis 2022 et une feuille de route RSE. Ce qui change avec le statut : la raison d’être et cinq objectifs sont écrits dans les statuts, donc opposables. Un comité de mission de 13 membres suit leur mise en œuvre et s’est réuni cinq fois en 2025. Un organisme indépendant les a vérifiés fin 2025 et a rendu un avis favorable. Et depuis ce passage, 1 % du résultat va chaque année à un fonds de mécénat. On passe d’intentions à des engagements contrôlés."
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
          ["Accompagner les transitions énergétique et environnementale", "4 989 clients conseillés sur leur transition, par exemple pour rénover un logement"]
        ] }] }
      ],
      source: "Source : rapport annuel 2025 de la caisse, bilan de la mission",
      notes: "Voici les cinq objectifs inscrits dans les statuts, avec un résultat marquant pour chacun. Pour l’égalité des chances : 243 jeunes accueillis, au-delà de l’objectif de 180. Pour la transition : 4 989 clients ont été accompagnés par un conseiller sur leur propre transition, et ce nombre a augmenté de 79 % sur les quatre derniers mois de 2025. Concrètement, le conseiller aborde par exemple la rénovation d’un logement mal classé : la plateforme du Groupe aide à choisir les travaux prioritaires, à estimer leur coût et les aides, et à trouver un artisan, puis le conseiller propose le financement. Pour les entreprises, un guide d’entretien sur les transitions est utilisé avant chaque financement."
    },

    {
      id: "territoire",
      kicker: { mark: "G", tone: "g", label: "Gouvernance · objectif 2" },
      title: "26 % du résultat réinvesti : des exemples",
      rows: [
        { cols: "1fr 1fr", grow: true, blocks: [
          { type: "card", icon: "rocket", tone: "g", title: "Le Village by CA de Rouen", text: "76 jeunes entreprises accompagnées depuis 2017, par exemple GreenBig, qui collecte les bouteilles en plastique pour les recycler.", items: [
            "2 ans d’accompagnement et de bureaux au Hangar 107, sur les quais",
            "Un suivi par des experts et plus de 50 partenaires",
            "Un réseau de 47 Villages by CA et des salons comme VivaTech"
          ] },
          { type: "rows", title: "Des projets avec un impact local", items: [
            { icon: "recycle", tone: "g", text: "Normandie Plastique Valorisation, au Grand-Quevilly : une usine qui recycle le PVC" },
            { icon: "building", tone: "g", text: "Résidences seniors à Mont-Saint-Aignan et Yvetot, logements étudiants au Havre" },
            { icon: "solar-panel", tone: "g", text: "Centrales solaires sur d’anciens sites à Saint-André-de-l’Eure et La Chapelle-Longueville" },
            { icon: "people-group", tone: "g", text: "Caisses locales : près de 900 projets locaux soutenus en 2025, pour 1,2 million d’euros" }
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 ; La Gazette, février 2026 ; Rouen Normandy Invest, avril 2026 ; Village by CA Rouen ; Le Journal des entreprises",
      notes: "Le deuxième objectif se traduit par 26 % du résultat réinvesti sur le territoire. Le Village by CA de Rouen, installé au Hangar 107, accompagne des jeunes entreprises pendant deux ans : des bureaux, un suivi par des experts, des mises en relation avec plus de 50 partenaires et le réseau national des Villages. 76 entreprises y sont passées depuis 2017, comme GreenBig, qui collecte les bouteilles en plastique pour le recyclage. Les filiales de la caisse investissent aussi directement : par exemple dans Normandie Plastique Valorisation, une usine de recyclage du PVC au Grand-Quevilly, dans des résidences seniors et des logements étudiants, et dans des centrales solaires installées sur des sites abandonnés. Enfin, les caisses locales, animées par des élus, ont soutenu près de 900 projets en 2025."
    },

    {
      id: "donnees",
      kicker: { mark: "G", tone: "g", label: "Gouvernance · à mon échelle" },
      title: "À mon échelle : des règles déjà en place dans mon équipe",
      rows: [
        { grow: true, blocks: [
          { type: "card", icon: "shield-halved", tone: "g", title: "Maîtriser les risques", items: [
            "Une analyse de risque métier (ARM) : ce qui peut mal tourner, et comment s’en protéger",
            "Un PV de recette : le métier valide l’application avant sa mise en service, et la décision est tracée"
          ] },
          { type: "card", icon: "user-lock", tone: "s", title: "Protéger la vie privée", items: [
            "Le RGPD : ne traiter que les données nécessaires",
            "Des requêtes limitées au strict minimum"
          ] },
          { type: "card", icon: "leaf", tone: "e", title: "Consommer moins", items: [
            "Moins de données échangées et stockées",
            "Donc moins de calcul et d’énergie"
          ] }
        ] },
        { end: true, blocks: [{ type: "thread", text: "Des règles de mon quotidien qui couvrent les trois critères ESG" }] }
      ],
      notes: "À mon niveau, plusieurs règles déjà en place dans mon équipe relèvent de la RSE. Pour la gouvernance : chaque application fait l’objet d’une analyse de risque métier, et d’un procès-verbal de recette, qui prouve que le métier l’a validée avant sa mise en service. Pour le social : le RGPD, avec le principe de ne traiter que les données nécessaires, ce qui nous amène à limiter les requêtes au strict minimum. Et pour l’environnement : moins de données échangées et stockées, c’est moins de calcul et donc moins d’énergie."
    },

    {
      id: "emissions",
      kicker: { mark: "E", tone: "e", label: "Environnement" },
      title: "Bâtiments et mobilité : −42 % d’émissions directes",
      rows: [
        { cols: "5fr 7fr", grow: true, blocks: [
          { type: "chart", title: "Émissions directes (gaz et carburant), en t CO2e", bars: [
            { label: "2024", value: 752 },
            { label: "2025", value: 437, tone: "e" }
          ] },
          { type: "rows", center: true, items: [
            { icon: "fire-flame-simple", tone: "e", value: "−37,5 %", text: "de gaz ; 7 chaudières remplacées par des pompes à chaleur" },
            { icon: "car-side", tone: "e", value: "63 sur 122", text: "véhicules électriques et 17 hybrides ; flotte : 190 → 142 t CO2e" },
            { icon: "users", tone: "e", value: "1 022", text: "trajets en covoiturage pour la 1re année de la plateforme : 18 724 km, 4,8 t CO2 évitées" },
            { icon: "bicycle", tone: "e", value: "Vélo et bus", text: "forfait mobilités durables et réductions sur les abonnements ; pas de chiffres d’usage publiés" }
          ] }
        ] }
      ],
      source: "Source : rapport annuel 2025 de la caisse, partie environnement",
      notes: "Les émissions directes de la caisse, c’est-à-dire le gaz des bâtiments et le carburant de la flotte, passent de 752 à 437 tonnes équivalent CO2, soit une baisse d’environ 42 %. Le gaz recule fortement, notamment parce que sept chaudières ont été remplacées par des pompes à chaleur. Plus de la moitié des 122 véhicules de la flotte sont électriques, et les émissions de la flotte passent de 190 à 142 tonnes. 92 bornes de recharge ont été installées. Le covoiturage entre collègues a démarré en 2025 sur l’application de mobilité : 1 022 trajets, soit près de 19 000 kilomètres. Pour le vélo et les transports en commun, il existe un forfait mobilités durables et une convention avec la Métropole de Rouen qui donne des réductions sur les abonnements, mais le rapport ne publie pas de chiffres d’usage."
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
            "Alimenter en partie le site d’Évreux et les agences proches",
            "Produire sur un parking déjà construit, sans prendre de terrain",
            "Béton drainant : la pluie s’infiltre, moins d’inondations et d’îlots de chaleur"
          ] },
          { type: "card", style: "deep", icon: "smog", tone: "e", title: "Et le CO2 ?", text: "Non chiffré dans le rapport. Ordre de grandeur : environ 12 t de CO2e, ce qu’émettrait la même électricité prise sur le réseau (52 g par kWh, ADEME). Un gain modeste : l’électricité achetée est déjà 100 % verte depuis 2018." }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; ADEME, Base Empreinte, mix électrique moyen 2024 ; calcul personnel",
      notes: "Le parc photovoltaïque d’Évreux couvre près de 1 400 mètres carrés de parking. Mis en service en mai 2025, il a produit 231 000 kilowattheures en huit mois, qui couvrent une partie des besoins du site d’Évreux et des agences voisines. Il produit sur un espace déjà construit, et le parking refait en béton drainant laisse l’eau de pluie s’infiltrer. Le rapport ne chiffre ni le CO2 ni l’eau. J’ai fait un calcul d’ordre de grandeur : au mix électrique moyen français, 52 grammes par kilowattheure selon l’ADEME, la même électricité aurait émis environ 12 tonnes. Le gain reste modeste, car l’électricité française est déjà peu carbonée et celle de la caisse est 100 % verte, d’origine hydraulique, depuis 2018. L’intérêt est surtout de produire soi-même. Ce parc est distinct des 4 989 clients conseillés : l’un réduit l’empreinte de la caisse, l’autre aide les clients dans leur propre transition."
    },

    {
      id: "numerique-groupe",
      kicker: { mark: "E", tone: "e", label: "Environnement · numérique" },
      title: "Où sont hébergées les applications du Groupe ?",
      rows: [
        { blocks: [
          { type: "stat", value: "80 %", text: "de la production informatique du Groupe gérée par sa filiale CA-GIP" },
          { type: "stat", value: "6", text: "centres de données exploités par CA-GIP" },
          { type: "stat", value: "1,34", text: "d’efficacité énergétique (PUE) au datacenter Greenfield, contre 1,5 en moyenne pour ce type de site" }
        ] },
        { grow: true, blocks: [
          { type: "rows", title: "Ce que fait le Groupe", grid: true, items: [
            { icon: "award", tone: "e", text: "Label Numérique Responsable niveau 2, le plus exigeant, obtenu par CA-GIP en 2024" },
            { icon: "wind", tone: "e", text: "Du free-cooling : l’air extérieur aide à refroidir les serveurs" },
            { icon: "cubes", tone: "e", text: "Kubernetes : les ressources d’une application suivent son activité réelle" },
            { icon: "chart-pie", tone: "e", text: "Green Pact : un outil pour suivre l’empreinte carbone de l’informatique" }
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 ; CA-GIP ; offres d’emploi CA-GIP, équipe Conteneurs ; CA-GIP sur JobTeaser",
      notes: "Côté numérique, la plupart des applications du Groupe sont hébergées par CA-GIP, la filiale informatique qui gère 80 % de la production informatique et exploite six centres de données. Le PUE mesure l’efficacité d’un centre de données : l’énergie totale divisée par celle des seuls serveurs, l’idéal étant 1. Le datacenter Greenfield est à 1,34, contre environ 1,5 pour des sites de ce niveau de sécurité. CA-GIP a obtenu en 2024 le label Numérique Responsable de niveau 2, le plus exigeant. Ses plateformes Kubernetes permettent d’ajuster les ressources d’une application à son activité : moins de serveurs allumés quand il y a peu d’utilisateurs. Et le Groupe suit l’empreinte carbone de son informatique avec un outil dédié, Green Pact."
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
      notes: "Dans ce cadre, à mon échelle, dans les applications internes : nous réduisons les requêtes au strict minimum, et nous utilisons beaucoup de cache, c’est-à-dire que nous gardons en mémoire un résultat déjà calculé au lieu de le recalculer à chaque fois. J’allège aussi mes traitements et je fais le ménage dans mes données. Côté matériel, la caisse garde ses ordinateurs un an de plus."
    },

    {
      id: "inclusion",
      kicker: { mark: "S", tone: "s", label: "Social" },
      title: "Inclusion : des résultats et ce qu’ils changent",
      rows: [
        { cols: "4fr 7fr", grow: true, blocks: [
          { type: "chart", title: "Jeunes en stage ou alternance, 2025", bars: [
            { label: "Objectif", value: 180 },
            { label: "Réalisé", value: 243, tone: "s" }
          ] },
          { type: "tiles", items: [
            { value: "5,23 %", text: "de salariés en situation de handicap, contre 4,31 % en 2024 ; la loi vise 6 %" },
            { value: "93/100", text: "à l’index égalité femmes-hommes ; sous 75, la loi impose des mesures correctives" },
            { value: "52 %", text: "de femmes parmi les jeunes cadres : le vivier des futurs postes de direction" },
            { value: "97,7 %", text: "des habitants à moins de 15 minutes d’un point de service, même à la campagne" }
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; service-public.fr, obligation d’emploi et index égalité",
      notes: "Sur le social, plusieurs résultats ont des conséquences concrètes. 243 jeunes ont été accueillis en stage ou en alternance, au-delà de l’objectif de 180, dans le cadre d’un plan jeunesse qui les aide à entrer dans la vie professionnelle. La part de salariés en situation de handicap progresse, à 5,23 % ; la loi fixe un objectif de 6 % aux entreprises d’au moins 20 salariés, et la caisse accompagne par exemple les démarches de reconnaissance avec un référent et des congés dédiés. L’index égalité est de 93 sur 100 : au-dessus de 75, aucune mesure corrective n’est imposée. 52 % des jeunes cadres sont des femmes, ce qui prépare la mixité des postes de direction. Et presque tous les habitants ont un point de service à moins d’un quart d’heure."
    },

    {
      id: "mecenat",
      kicker: { mark: "S", tone: "s", label: "Social · engagement citoyen" },
      title: "Mécénat : des exemples concrets",
      rows: [
        { blocks: [
          { type: "stat", value: "1 %", text: "du résultat versé chaque année à un fonds de mécénat" },
          { type: "stat", value: "1,4 million €", text: "redistribués à 1 000 actions dans l’Eure et la Seine-Maritime" },
          { type: "stat", value: "≈ 200", text: "salariés inscrits au mécénat de compétences, environ 10 %" }
        ] },
        { grow: true, blocks: [
          { type: "card", icon: "wheat-awn", tone: "s", title: "La fondation FARM", items: [
            "Créée en 2005 par le Crédit Agricole, reconnue d’utilité publique",
            "Elle travaille sur des agricultures durables, surtout dans les pays du Sud",
            "Présidée par Pascal Lheureux, président de notre caisse"
          ] },
          { type: "card", icon: "hand-holding-heart", tone: "s", title: "D’autres actions", items: [
            "« Jeu, santé et match » : du sport gratuit pour des femmes soignées d’un cancer du sein",
            "La Cravate solidaire : une salariée coache des personnes en réinsertion",
            "Fin de carrière : jusqu’à 3 ans dans une association, salaire maintenu"
          ] }
        ] }
      ],
      source: "Sources : L’Union agricole, mai 2026 ; creditagricole.info, décembre 2025 et septembre 2026 ; fondation FARM ; rapport annuel 2025",
      notes: "Depuis le passage en société à mission, 1 % du résultat est versé chaque année à un fonds de mécénat : 1,4 million d’euros ont été redistribués à un millier d’actions sur les deux départements. La caisse soutient par exemple la fondation FARM, créée par le Crédit Agricole en 2005 et reconnue d’utilité publique : c’est un centre de réflexion et d’action pour des agricultures durables, surtout dans les pays du Sud, et elle est présidée par le président de notre caisse, Pascal Lheureux. Autre exemple local : le programme Jeu, santé et match, porté par le club de tennis de Mont-Saint-Aignan. Depuis mai 2025, chaque salarié peut aussi donner cinq jours par an à une association, sur son temps de travail : près de 200 se sont inscrits. Une collègue coache par exemple des personnes en réinsertion avec La Cravate solidaire."
    },

    {
      id: "accessibilite",
      kicker: { mark: "S", tone: "s", label: "Social · clients" },
      title: "Un numérique accessible, mis en place par le Groupe",
      rows: [
        { cols: "2fr 3fr", grow: true, blocks: [
          { type: "card", style: "deep", icon: "universal-access", tone: "s", title: "Une obligation depuis 2025", text: "Depuis le 28 juin 2025, les services bancaires en ligne doivent être accessibles aux personnes handicapées. La caisse cite ses numéros d’appel, ses parcours digitaux et sa plateforme de déclaration de sinistres." },
          { type: "rows", title: "Ce que le Groupe met en place", items: [
            { icon: "list-check", tone: "s", text: "Un plan d’accessibilité sur 3 ans, de 2025 à 2027" },
            { icon: "user-tie", tone: "s", text: "Un référent accessibilité numérique, nommé en juillet 2025" },
            { icon: "file-circle-check", tone: "s", text: "Des déclarations d’accessibilité publiées pour les sites et applications clients" },
            { icon: "volume-high", tone: "s", text: "Pour une personne aveugle : lecteur d’écran, textes alternatifs, navigation au clavier" }
          ] }
        ] }
      ],
      source: "Sources : Mon Parcours Handicap, directive européenne sur l’accessibilité ; Crédit Agricole S.A., schéma pluriannuel d’accessibilité 2025-2027 ; rapport annuel 2025",
      notes: "Le social, c’est aussi l’inclusion des clients. Depuis juin 2025, une directive européenne impose aux services bancaires en ligne d’être accessibles. Le rapport de la caisse cite l’accessibilité des numéros d’appel, des parcours digitaux et de la plateforme de gestion des sinistres. Au niveau du Groupe, qui gère les sites et applications publics, Crédit Agricole S.A. a adopté un plan d’accessibilité pour 2025 à 2027, avec une gouvernance dédiée, un référent accessibilité numérique nommé en juillet 2025 et la publication des déclarations d’accessibilité. Pour une personne aveugle, cela veut dire un site lisible par un lecteur d’écran, des textes alternatifs pour les images et une navigation complète au clavier."
    },

    {
      id: "progres",
      kicker: { mark: "5", label: "Bilan · regard critique" },
      title: "Des axes de progrès, identifiés par l’entreprise",
      rows: [
        { cols: "3fr 2fr", grow: true, mid: true, blocks: [
          { type: "rows", center: true, items: [
            { mark: "E", tone: "e", text: "Électricité : +10 %, car les bornes rechargent la flotte électrique. Elle est verte, mais le but reste de consommer moins" },
            { mark: "E", tone: "e", text: "Chauffage : encore 28 chaudières au gaz, pour un objectif de −80 % d’énergie fossile en 2030" },
            { mark: "E", tone: "e", text: "Rénovation : isoler les bâtiments, à Évreux depuis fin 2025, puis à Bois-Guillaume en 2027" },
            { mark: "S", tone: "s", text: "Mécénat de compétences : environ 10 % des salariés inscrits la première année" }
          ] },
          { type: "card", style: "deep", icon: "binoculars", tone: "g", title: "Les ambitions de la gouvernance", items: [
            "2026 : amplifier l’impact des 5 objectifs",
            "Mobiliser davantage les salariés et les élus des caisses locales",
            "Un comité de mission en « vigie critique », et un contrôle externe tous les 2 ans"
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; creditagricole.info, décembre 2025",
      notes: "Pour garder un regard critique, j’ai retenu les axes de progrès que l’entreprise publie elle-même. L’électricité augmente de 10 %, surtout à cause des bornes qui rechargent la flotte électrique : c’est le prix de l’abandon du carburant. Comme elle est verte et hydraulique, elle émet peu, mais l’objectif reste la sobriété. Il reste 28 chaudières au gaz, alors que la caisse vise 80 % d’énergie fossile en moins pour le chauffage d’ici 2030 par rapport à 2020. Les rénovations visent l’enveloppe des bâtiments, c’est-à-dire l’isolation : Évreux a commencé fin 2025, le siège de Bois-Guillaume suivra en 2027. Le mécénat de compétences est récent, avec un salarié sur dix inscrit. Enfin, la gouvernance fixe l’ambition 2026 : amplifier l’impact et mobiliser davantage salariés et élus. Le comité de mission se décrit comme une vigie critique, et un organisme extérieur revérifie la mission tous les deux ans."
    },

    {
      id: "retour-experience",
      kicker: { mark: "5", label: "Bilan · retour d’expérience" },
      title: "Réussites, limites, pistes",
      rows: [
        { grow: true, blocks: [
          { type: "card", icon: "circle-check", tone: "e", title: "Réussites", items: [
            "Un état des lieux complet de l’entreprise à mission",
            "Un lien concret entre la RSE et le métier de développeur",
            "Des pratiques déjà en place : ARM, recette, RGPD, cache"
          ] },
          { type: "card", icon: "triangle-exclamation", tone: "r", title: "Limites", items: [
            "Une analyse fondée sur les données publiques : rapport annuel et presse",
            "Un premier rapport au format européen : certaines données ne sont pas encore publiées",
            "Pas d’outil pour mesurer l’empreinte d’une application interne"
          ] },
          { type: "card", icon: "lightbulb", tone: "s", title: "Pistes", items: [
            "La Fresque du Numérique : un atelier de 3 h en équipe sur l’impact du numérique",
            "Partager les bonnes pratiques de sobriété entre équipes de développement",
            "Suivre un référentiel d’écoconception, comme le RGESN"
          ] }
        ] }
      ],
      source: "Sources : rapport annuel 2025 de la caisse ; La Fresque du Numérique",
      notes: "Réussites : un état des lieux complet de l’entreprise à mission, et un lien concret entre la RSE et mon métier, avec des pratiques déjà en place. Limites : mon analyse repose sur les données publiques, car je n’ai pas accès aux chiffres internes ; c’est aussi le premier rapport au format européen, et certaines données, comme la consommation d’énergie, ne sont pas encore publiées ; enfin, il n’existe pas d’outil simple pour mesurer l’empreinte d’une application interne. Pistes : la Fresque du Numérique, un atelier collaboratif de trois heures avec des cartes, sur le modèle de la Fresque du Climat, qui fait comprendre l’impact environnemental du numérique ; le partage des bonnes pratiques entre équipes de développement ; et un référentiel d’écoconception comme le RGESN, publié par l’État."
    },

    {
      id: "competences",
      kicker: { mark: "6", label: "Compétences" },
      title: "Ce que je retiens pour la suite",
      rows: [
        { grow: true, blocks: [
          { type: "rows", title: "Compétences acquises", items: [
            { icon: "chart-line", text: "Analyser un rapport de durabilité" },
            { icon: "code", text: "Relier un enjeu RSE à un métier technique" },
            { icon: "magnifying-glass", text: "Garder un regard critique et nuancé" },
            { icon: "bullseye", text: "Structurer et présenter un projet" }
          ] },
          { type: "card", style: "deep", title: "Ma posture professionnelle", text: "Dans mes futurs postes de développeur, je garde trois réflexes :", checks: [
            "Penser dès la conception aux données, à l’énergie et à l’accessibilité",
            "Respecter les règles, comme le RGPD ou la recette, même quand les délais pressent",
            "Choisir la solution la plus sobre quand elle suffit"
          ] }
        ] }
      ],
      notes: "Ce projet m’a appris à lire un rapport de durabilité, à relier la RSE à mon métier technique et à garder un regard nuancé. Pour la suite, dans mes futurs postes de développeur, je garde trois réflexes : penser dès la conception d’une application aux données, à l’énergie et à l’accessibilité ; respecter les règles, comme le RGPD, l’analyse de risque ou la recette, même quand les délais sont courts ; et choisir la solution la plus sobre quand elle suffit."
    },

    {
      id: "conclusion",
      layout: "cover",
      eyebrow: "Conclusion",
      title: "Une mission fixe un cap, à chacun de la décliner",
      subtitle: "Merci. Des questions ?",
      notes: "Pour conclure : le statut de société à mission donne un cap à toute l’entreprise, contrôlé de l’extérieur, et chacun peut le décliner à son niveau, y compris dans le code. Merci de votre attention, je suis prêt pour vos questions."
    },

    {
      id: "sources",
      kicker: { label: "Bibliographie" },
      title: "Sources",
      rows: [
        { blocks: [{ type: "links", cols: 2, items: [
          { text: "Crédit Agricole Normandie-Seine, rapport financier annuel 2025, avec le rapport de durabilité et le bilan de la mission", url: "https://ml-eu.globenewswire.com/Resource/Download/d9c81018-3468-4c80-b014-9034f2e1257b" },
          { text: "Page « Informations réglementées » de la caisse", url: "https://www.credit-agricole.fr/ca-normandie-seine/particulier/informations/informations-reglementees-maj.html" },
          { text: "Convocation à l’assemblée générale extraordinaire du 13 juin 2024", url: "https://rendementbourse.com/ccn-crcam-norm-seine/assemblee-generale" },
          { text: "justice.fr, la qualité de société à mission", url: "https://www.justice.fr/fiche/qualite-societe-mission" },
          { text: "Bpifrance Création, la qualité de société à mission", url: "https://bpifrance-creation.fr/encyclopedie/structures-juridiques/choix-du-statut-generalites/qualite-societe-a-mission" },
          { text: "ADP, loi Rixain, échéance du 1er mars 2026", url: "https://www.fr.adp.com/ressources/documentations/articles/e/loi-rixain-echeance-1er-mars-2026.aspx" },
          { text: "FBF, chiffres clés de l’emploi bancaire en 2025", url: "https://www.fbf.fr/uploads/2026/07/Chiffres-cles-et-evolution-de-lemploi-dans-le-secteur-bancaire-en-2025-2.pdf" },
          { text: "service-public.fr, index de l’égalité professionnelle", url: "https://entreprendre.service-public.gouv.fr/actualites/A16108" },
          { text: "justice.fr, obligation d’emploi des travailleurs handicapés", url: "https://www.justice.fr/fiche/obligation-emploi-travailleurs-handicapes-oeth" },
          { text: "La Gazette, soutien aux entreprises et projets locaux en 2025", url: "https://www.lagazettefrance.fr/article/en-2025-le-credit-agricole-normandie-seine-a-poursuivi-son-soutien-aux-entreprises-et-projets-locaux" },
          { text: "Rouen Normandy Invest, nouvelles start-up du Village by CA, avril 2026", url: "https://www.rouennormandyinvest.com/actualites/a-rouen-le-village-by-ca-accueil-quatre-nouvelles-start-up/" },
          { text: "Village by CA Rouen Vallée de Seine, les start-up accompagnées", url: "https://rouen.levillagebyca.com/start-up/" },
          { text: "Le Journal des entreprises, l’usine de Normandie Plastique Valorisation", url: "https://www.lejournaldesentreprises.com/article/normandie-plastique-valorisation-investit-10-millions-deuros-dans-sa-nouvelle-usine-de-recyclage-2129207" },
          { text: "CA-GIP, présentation et label Numérique Responsable", url: "https://www.ca-groupinfrastructureplatform.fr/" },
          { text: "CA-GIP, datacenter et RSE (JobTeaser)", url: "https://www.jobteaser.com/fr/companies/ca-gip/newsfeed/02c893d5-9915-4466-887e-5487fc9d77dd-datacenter-et-rse-indissociables" },
          { text: "ADEME, Base Empreinte, facteurs d’émission", url: "https://base-empreinte.ademe.fr/" },
          { text: "L’Union agricole, « Le CA Normandie-Seine amplifie ses accompagnements », mai 2026", url: "https://www.union-agricole.fr/le-ca-normandie-seine-amplifie-ses-accompagnements" },
          { text: "creditagricole.info, le mécénat de compétences, décembre 2025", url: "https://www.creditagricole.info/articles/le-mecenat-de-competences-nouvel-outil-dengagement-au-credit-agricole-normandie-seine/" },
          { text: "creditagricole.info, « Jeu, santé et match », septembre 2026", url: "https://www.creditagricole.info/articles/jeu-sante-et-match-un-reel-soin-de-support-face-au-cancer-du-sein/" },
          { text: "Fondation FARM, présentation et gouvernance", url: "https://fondation-farm.org/en/la-fondation/" },
          { text: "Crédit Agricole S.A., schéma pluriannuel d’accessibilité 2025-2027", url: "https://www.credit-agricole.com/en/pdfPreview/207784" },
          { text: "Mon Parcours Handicap, directive européenne sur l’accessibilité", url: "https://www.monparcourshandicap.gouv.fr/actualite/accessibilite-numerique-et-handicap-entree-en-vigueur-de-leaa" },
          { text: "La Fresque du Numérique", url: "https://www.fresquedunumerique.org/" },
          { text: "Commission européenne (2011), définition de la RSE ; norme ISO 26000" }
        ] }] }
      ],
      notes: "Les liens s’ouvrent dans un nouvel onglet. Le rapport financier annuel est public : il est déposé auprès de l’AMF et disponible sur le site de la caisse."
    }
  ]
};
