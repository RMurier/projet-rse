# Présentation RSE en HTML

Diaporama de 21 diapositives pour l'oral du projet RSE (CESI).
HTML, CSS et JavaScript simples, sans outil de compilation : il suffit d'un navigateur.

## Ouvrir la présentation

- **Le plus simple :** double-cliquer sur `index.html`.
- **Avec un petit serveur local** (recommandé) : dans ce dossier, lancer `python3 -m http.server 8000`, puis ouvrir http://localhost:8000.
- **En ligne :** déposer le dossier tel quel sur GitHub Pages, Netlify ou tout hébergement de fichiers statiques.

Les polices Inter et Space Grotesk viennent de Google Fonts. Sans Internet, la présentation passe en Arial ; les icônes, elles, sont incluses dans le dossier `vendor/`.

## Mise en ligne automatique

Le fichier `.github/workflows/pages.yml` publie la présentation sur GitHub Pages à chaque push sur `master` : https://rmurier.github.io/projet-rse/
Une seule fois, dans le dépôt : Settings › Pages › Source : « GitHub Actions ». Le déploiement prend environ une minute (onglet Actions).

## Pendant l'oral

| Action | Touche ou bouton |
|---|---|
| Diapositive suivante | → , Espace, Page suivante, bouton › |
| Diapositive précédente | ← , Page précédente, bouton ‹ |
| Première ou dernière | Début, Fin |
| Notes d'orateur | N, bouton Notes |
| Plein écran | F, bouton Plein écran |

Chaque diapositive a sa propre adresse (`index.html#mission`, `#sources`…), pratique pour reprendre à un endroit précis. Sur téléphone, on glisse d'une diapositive à l'autre.

## Exporter en PDF pour le CESI

Ouvrir la présentation dans Chrome ou Edge, faire Ctrl+P, choisir « Enregistrer au format PDF », orientation Paysage, marges Aucune, et cocher « Graphiques d'arrière-plan ». On obtient une diapositive par page.

## Structure

```
index.html                 la page : barre de navigation et zone des diapositives
css/styles.css             le thème : couleurs, tailles, mises en page
js/slides.js               le CONTENU : tous les textes, chiffres et notes
js/app.js                  le moteur : transforme slides.js en diapositives, gère la navigation
vendor/fontawesome/        les icônes (Font Awesome Free 6.5.1, licence dans le dossier)
```

## Modifier le contenu

Tout se passe dans `js/slides.js`. Chaque diapositive est un objet :

```js
{
  id: "mission",                                        // ancre dans l'adresse
  kicker: { mark: "G", tone: "g", label: "Gouvernance" }, // pastille au-dessus du titre
  title: "D’une banque mutualiste à une entreprise à mission",
  rows: [                                               // lignes de blocs, de haut en bas
    { cols: "2fr 3fr", grow: true, blocks: [ ...blocs... ] }
  ],
  source: "Source : …",                                 // ligne en bas, facultative
  notes: "Ce que je dis à l'oral."                      // touche N
}
```

Options d'une ligne : `cols` donne la largeur des colonnes (égales par défaut), `grow: true` lui fait prendre la hauteur restante, `end: true` la colle en bas de la diapositive, `mid: true` centre verticalement ses blocs au lieu de les étirer. Sur téléphone, les colonnes s'empilent toutes seules.

Tons : `"g"` Gouvernance (rouge), `"e"` Environnement (vert), `"s"` Social (turquoise), `"r"` alerte (rouge foncé).
Icônes : n'importe quel nom d'icône « solid » de Font Awesome 6, sans le préfixe `fa-` (voir fontawesome.com/icons).

Pour la couverture et la conclusion : `layout: "cover"` avec `eyebrow`, `title`, `subtitle` et `byline` (liste de lignes).

### Types de blocs

| type | Champs | Rendu |
|---|---|---|
| `card` | `icon`, `tone`, `title`, `text`, `items` (liste), `checks` (liste cochée), `ref`, `style: "deep"` (fond sombre) | Carte |
| `stat` | `value`, `text` | Chiffre clé dans une carte |
| `tiles` | `items` : liste de `{ value, text }` | Grille de chiffres clés |
| `rows` | `title`, `items` : `{ icon` ou `mark, tone, value, text }`, `center`, `grid`, `thread` | Liste avec icônes |
| `chart` | `title`, `bars` : `{ label, value, tone }` | Graphique en barres |
| `table` | `head` (liste), `rows` (liste de listes) | Tableau |
| `quote` | `label`, `text`, `note` | Citation sur fond sombre |
| `steps` | `items` : `{ title, text }` | Frise chronologique |
| `alert` | `value`, `text`, `cite` | Chiffre d'alerte sur fond rouge |
| `esg` | `title`, `note`, `pills` : `{ mark, tone, label }` | Bandeau E, S, G |
| `toc` | `group` (titre de l'encadré), `items` : `{ num, tone, tag, title, text, group }` ; les étapes avec `group: true` sont réunies dans l'encadré | Sommaire lu de haut en bas |
| `thread` | `text` | Phrase clé sur fond clair |
| `links` | `items` : `{ text, url }`, `cols: 2` pour deux colonnes | Liste de sources (liens https) |
| `text` | `text` | Paragraphe simple |

Pour ajouter un type de bloc : écrire sa fonction de rendu dans l'objet `B` de `js/app.js`, puis son style dans `css/styles.css`.

## Modifier les couleurs

Les couleurs sont des variables en haut de `css/styles.css` (`--dark`, `--green`, `--teal`, `--red`…), inspirées du Crédit Agricole : vert foncé `#006F4E`, turquoise `#009B9D`, rouge `#ED1C24`. Changer une valeur la change sur toutes les diapositives.

## Bon à savoir

- Tous les textes de `slides.js` sont affichés comme du texte : une balise HTML écrite dedans s'affiche telle quelle, elle n'est pas interprétée.
- La typographie française est automatique : espaces insécables avant « : ; ? ! », dans les nombres (1 878, 1,2 M€, 42 %) et traits d'union insécables dans les noms propres (Normandie-Seine). On écrit des espaces normales dans `slides.js`.
