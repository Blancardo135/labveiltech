# CLAUDE.md — LabVeilTech (site Hugo)

Site de veille technologique de Romain Blanchard, réalisé pour le cours LabVeilTech (HEIG-VD).
Domaine : **UX (surtout user research) × intégration de l'IA**.
Langue du site : **français** (`defaultContentLanguage = "fr"`, `languageCode = "fr-CH"`).

---

## Consignes générales : grille d'évaluation du cours

Cours : Lab 3/5 « Veille technologique », M53, HEIG-VD, COMEM (Marc Friederich), slides du 14 décembre.
**Chaque tâche doit servir un de ces critères.** Avant de terminer une tâche, vérifier quels critères elle couvre.
La grille ci-dessous totalise 80 %. Les 20 % restants ne sont pas précisés ici ; demander à Romain si besoin.

### Ce que demandent les slides du Lab 3
- **Definition of Done (pour le prochain cours)** : site Hugo en place et **pipeline de publication** fonctionnel.
- **Exercice pratique nº5** : choisir un SSG ; créer un repo GitHub nommé **`labveilletech`** ; créer le site ; bien choisir et installer un thème ; créer la page À propos.
  - Repo réel : **[Blancardo135/labveiltech](https://github.com/Blancardo135/labveiltech)** (nom confirmé par Romain le 22 décembre 2026, au lieu de `labveilletech` demandé par la consigne). URL publique : `https://blancardo135.github.io/labveiltech/`. Remote git en SSH : `git@github.com:Blancardo135/labveiltech.git`.
- **Arborescence attendue par l'enseignant** :
  - Accueil
  - Articles : **Article 0** « Mon système de veille, mes abonnements, ma routine » · **Article 1** « Apprendre avec les LLM dans mon domaine » · **Articles 2, 3, 4** (les 3 signaux)
  - À propos : Ikigai, domaine, taxonomies, **à propos de moi**, comment j'ai fait ce site
- Déjà rendu au Lab 3 : canaux et émetteur·ices, définition du classement, première description du système, 3 signaux, dont un signal d'une entreprise phare du domaine (NN/g).

### 70 % : contenu du blog et démarche de veille
| # | Critère | Où il est traité sur le site |
|---|---|---|
| C1 | Le domaine de veille est défini et relié aux intérêts professionnels de l'étudiant·e | À propos → Ikigai et Fiche de domaine (§5.1, §5.2) |
| C2 | La page « À propos » explique le domaine, les taxonomies retenues et **leur utilité pour organiser la veille** | À propos → Taxonomie et Système de classification (§4) |
| C3 | Le système de veille est décrit concrètement : **sources d'écoute, choix des sources, méthode de suivi** | Article « Mon système de veille » (§5.3) |
| C4 | Les articles sur le domaine s'appuient sur des **sources citées** | Section `## Source` obligatoire, avec lien et auteur |
| C5 | Les articles expliquent l'**intérêt** des informations pour le domaine et **quand / dans quel contexte** elles pourraient être utiles | Section « Comment utiliser et mobiliser ce signal dans le futur » |
| C6 | L'analyse **ne se limite pas au résumé** : elle relie le signal au domaine et apporte un **regard personnel et argumenté** | Le résumé est isolé dans `## Résumé` ; l'analyse personnelle va dans « Ce que j'en ai appris » |

### 10 % : réalisation technique et restitution
| # | Critère | Où il est traité |
|---|---|---|
| T1 | Site généré avec un **SSG** | Hugo (§1) |
| T2 | Le choix de la solution permet d'aborder la **frugalité** et la **longévité** du site | À propos → Pourquoi Hugo (§6) |
| T3 | Thème et présentation **cohérents avec le domaine** et qui **facilitent la restitution** | Identité visuelle (§2) et filtres par taxonomie (§4) |
| T4 | Site **hébergé sur GitHub**, génération **automatisée avec GitHub Actions** (pipeline CI/CD) | `.github/workflows/gh-pages.yml` (§1.1), documenté dans À propos |

### Conséquences pour la rédaction (C4–C6)
- Ne **jamais** écrire un article « signal » qui ne serait qu'un résumé. Le résumé tient en **un paragraphe**, dans sa propre section ; tout le reste de l'article est de l'analyse. Chaque article doit contenir :
  1. la source citée précisément (C4) ;
  2. un résumé fidèle et reformulé, en un paragraphe ;
  3. ce que le signal apporte **à mon domaine** (UX research × IA), avec un avis argumenté : accord, désaccord, limites, lien avec les autres signaux (C6) ;
  4. des contextes d'usage concrets, avec le moment et la situation : projet, phase du processus UX, type de client (C5).
- Les liens entre signaux comptent comme de l'analyse (C6). Exemple : S2 rejoint S3 sur la recherche continue ; S1 nuance S3 sur la vitesse.
- Lien vers un autre article : le mettre **sur le nom du signal ou de l'auteur·e** dans la phrase (ex. « le signal de [Thorsten Jonas](…) »), jamais entre parenthèses après le nom (décision de Romain du 14 décembre 2026).
- Style (décision de Romain du 14 décembre 2026) : pas de tirets cadratins (—), pas de transitions par point-virgule (faire deux phrases), citations des sources traduites en français. Titre d'un article signal : la phrase en français seule, sans préfixe « Signal · » ni titre anglais (exception choisie par Romain : S4 garde son titre anglais entre guillemets, « A forklift to pick a daisy »). Dans « Ce que j'en ai appris » et « Comment utiliser… », chaque paragraphe et chaque puce commence par quelques mots en gras.

---

## 0. Règle n°1 : le site reste 100 % statique

Elle passe avant toutes les autres. En cas de doute, la réponse est non.

- Tout le site est produit par `hugo` au build : du HTML, du CSS et un peu de JS vanilla dans `public/`. Aucun serveur, aucune base de données, aucune API à l'exécution.
- **Interdit** : backend (Node, PHP, Laravel…), fonctions serverless, formulaires qui envoient des données, CMS headless, commentaires (Disqus inclus), frameworks JS (React, Vue, Alpine…), trackers ou analytics tiers, CDN tiers pour les polices ou les scripts.
- **Autorisé** : du JS vanilla léger en *progressive enhancement*. Le site doit rester entièrement lisible et navigable sans JS. Exemple : filtrer les articles à partir d'un `index.json` produit par Hugo.
- Les données dynamiques (listes, filtres, facettes) viennent des **taxonomies Hugo**, de `data/` ou de *front matter*, puis sont rendues au build.
- Toutes les ressources (polices, images, icônes) sont hébergées dans le repo, sous `static/` ou `assets/`.
- Avant chaque commit : `hugo --gc --minify` doit compiler **sans erreur ni WARN**.
- Pendant qu'un `hugo server` tourne, ne pas builder dans `public/` (le serveur sert ce dossier : les liens pointeraient vers GitHub Pages). Vérifier avec `hugo --minify -d <dossier temporaire>`, ou lancer le serveur avec `--renderToMemory`.

---

## 1. Stack et commandes

- **Hugo** : édition standard, v0.170.0 en local et dans la pipeline. PaperMod exige ≥ v0.158.0 et n'utilise pas Sass, donc l'édition extended n'est pas nécessaire.
- **Thème** : `PaperMod` ([adityatelange/hugo-PaperMod](https://github.com/adityatelange/hugo-PaperMod)), installé en submodule git dans `themes/PaperMod`. Il remplace hugo-blog-awesome, choix de Romain du 14 décembre 2026.
- **Environnement** : Windows (cmd/PowerShell), projet dans un dossier synchronisé par OneDrive.

```cmd
hugo server -D                 :: dev avec brouillons → http://localhost:1313
hugo --gc --minify             :: build de prod dans public/
hugo new content articles\mon-article.md
git submodule update --init --recursive   :: après un clone
```

### Règles sur le thème
- **Ne jamais modifier `themes/PaperMod/`** : c'est un submodule.
- Toute personnalisation passe par la **surcharge** à la racine du projet, avec la même arborescence que le thème :
  - templates : `layouts/…` (ex. `layouts/_partials/post_meta.html`, `layouts/single.html`). PaperMod prévoit aussi des points d'extension vides : `layouts/_partials/extend_head.html`, `extend_footer.html`, `extend_post_content.html` ;
  - styles : fichiers CSS dans `assets/css/extended/` (chargés automatiquement par PaperMod). La charte est dans `assets/css/extended/charte.css`. Avant de surcharger un fichier, vérifier son nom et son chemin exacts dans le thème.
- Surcharges en place : `layouts/home.html` (accueil), `layouts/articles/list.html` + `layouts/_partials/article_row.html` (liste filtrable), `layouts/_partials/post_meta.html` (catégorie), `layouts/_partials/post_nav_links.html` (en bas d'article : juste « Article suivant » + titre, discret), `layouts/_partials/breadcrumbs.html` (en haut d'article : lien « ← Tous les articles » à la place du fil d'Ariane), `layouts/_shortcodes/` (`ikigai`, `cartes`/`carte`, `taxonomie` en panneau de filtres sur une ligne, `socle`), `assets/css/extended/charte.css`, `assets/js/filtres.js`, `data/taxonomie.yaml`, `data/ikigai.yaml`, `static/favicon.svg`, `static/fonts/`.
- Markdown : `{.etapes}` sous une liste numérotée l'affiche en étapes (attributs de bloc Goldmark activés).
- Avant de surcharger, lire le fichier d'origine dans `themes/` et ne recopier que ce qui est nécessaire.

### 1.1 Hébergement et CI/CD (critère T4) : GitHub Pages + GitHub Actions
On suit la méthode montrée dans les slides : `peaceiris/actions-hugo` pour installer Hugo, puis `peaceiris/actions-gh-pages`, qui publie `public/` sur la branche **`gh-pages`**.
- Repo GitHub **`Blancardo135/labveiltech`**. Dans Settings → Pages → Source : **Deploy from a branch** → `gh-pages` / `(root)`, à régler après le premier run.
- Settings → Actions → General → Workflow permissions : **Read and write** (nécessaire pour pousser sur `gh-pages`).
- **On ne commit jamais `public/`.** C'est le workflow qui construit et publie à chaque push sur `main`.
- `baseURL` dans `hugo.toml` : `https://blancardo135.github.io/labveiltech/`.
- **Version de Hugo épinglée**, jamais `latest`, et identique à la version locale. Les slides le présentent comme une dette inévitable assumée.
- Les 5 étapes que le pipeline automatise (à reprendre dans À propos) : nouvelle version → installer les outils → récupérer le code → générer le site → publier.

`.github/workflows/gh-pages.yml` :
```yaml
name: github pages

on:
  push:
    branches:
      - main

permissions:
  contents: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    concurrency:
      group: ${{ github.workflow }}-${{ github.ref }}
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: true   # récupère le thème (submodule)
          fetch-depth: 0     # historique complet pour .GitInfo et .Lastmod

      - name: Setup Hugo
        uses: peaceiris/actions-hugo@v3
        with:
          hugo-version: '0.170.0'   # même version qu'en local, jamais 'latest'
          extended: false           # PaperMod n'utilise pas Sass : l'édition standard suffit

      - name: Build
        run: hugo --gc --minify

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        if: github.ref == 'refs/heads/main'
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./public
```
- Après chaque modification du workflow, vérifier que le run passe au vert dans l'onglet **Actions**. Un build rouge = tâche non terminée.
- Le pipeline est un contenu à part entière : l'expliquer dans « À propos → Comment j'ai fait ce site » (push → build → déploiement, ce que ça apporte, les limites).

### `.gitignore`
```
public/
resources/_gen/
.hugo_build.lock
```

---

## 2. Identité visuelle

Elle reprend la charte du portfolio romainblanchard.ch.

### Couleurs
```scss
--c-primary:  #0D2A72;  // bleu marine : titres, liens, accents, header
--c-bg:       #FFFFFF;  // fond
--c-text:     #374151;  // texte courant (gris anthracite)
```
- **Ikigai en bleu et blanc** (décision de Romain du 14 décembre 2026) : tout ce qui concerne l'ikigai reste dans les couleurs de la charte. Schéma = cercles bleu translucide (`rgba(13,42,114,.07)`) avec contour bleu, centre en pastille marine texte blanc ; cartes sur fond `#F3F6FC` avec filet marine en haut.
  - Quatre nuances de bleu, une par cercle et par catégorie (point de couleur dans la liste d'articles) :
```scss
--ik-monde:  #0D2A72;  // « Ce dont le monde a besoin »      → Recherche utilisateur
--ik-amour:  #4B6BC2;  // « Ce que j'aime »                  → Intégration IA
--ik-talent: #8FA6DD;  // « Ce pour quoi je suis doué »      → Conception
--ik-metier: #C9D5F0;  // « Ce pour quoi je peux être payé » → Accompagnement
```
  - Tags : fond `rgba(13,42,114,.06)`, contour `rgba(13,42,114,.2)`, texte marine.
  - L'ikigai n'apparaît que sur À propos (pas sur l'accueil).
- Pas d'autres couleurs sans validation, à part des variantes de celles-ci (opacité, `color-mix` avec du blanc).
- Contraste minimum WCAG AA. #374151 et #0D2A72 sur blanc passent tous les deux.
- **Dark mode** : **désactivé** (`defaultTheme = "light"`, `disableThemeToggle = true`), faute d'une déclinaison de la charte. Pour le réactiver plus tard, le décliner à partir de la même palette (fond #0D2A72 ou très foncé, texte blanc). Voir la dette technique.

### Typographie
- Police : **Geist** (Vercel, licence SIL OFL 1.1). Choix de Romain du 14 décembre 2026 (après Helvetica Neue condensée puis Inter Tight).
- Auto-hébergée : `static/fonts/geist-latin-wght.woff2` (variable, graisses 100 à 900, sous-ensemble latin, 29 Ko) et sa licence `static/fonts/Geist-OFL.txt`. Source : paquet `@fontsource-variable/geist` 5.3.1. Déclarée par `@font-face` dans `assets/css/extended/charte.css`.
```css
font-family: "Geist", "Helvetica Neue", Helvetica, Arial, sans-serif;
```
- Graisses : texte 400, menu 500, titres 700. Titres : `line-height: 1.1`, `letter-spacing: -0.025em` (titre de l'accueil : -0.045em). Texte courant : `line-height: 1.65`. Texte en pleine largeur (décision de Romain du 14 décembre 2026, plus de limite à 70ch).
- **Demander à Romain avant de changer de police.**

### Principes UI
- Sobre et éditorial, beaucoup de blanc, aucun effet gratuit.
- **Boutons en pilule**, façon apple.com (`border-radius: 980px`) : `.btn-primary` (fond marine, texte blanc) et `.btn-secondary` (contour marine).
- Pastilles `.chip` arrondies : tags en bleu très clair (`#mot`), catégories avec un point de leur nuance de bleu ; état actif = fond marine, texte blanc.
- Accessibilité : HTML sémantique, `alt` sur toutes les images, focus visible, navigation au clavier, `prefers-reduced-motion` respecté.

---

### Pages d'article (simplifiées le 14 décembre 2026)
- Articles en **pleine largeur**, alignés à gauche, comme la liste d'articles et À propos (décision de Romain du 14 décembre 2026).
- Pas de fil d'Ariane, pas de sommaire (sauf À propos), pas d'auteur répété : méta = date · catégorie · temps de lecture.
- En-tête d'article bien distinct du texte (décision de Romain du 14 décembre 2026) : grand titre, chapeau (description) en marine, méta, puis un filet fin avant le contenu.
- **Éviter les tableaux dans les articles** : préférer des listes à puces courtes. La section `## Source` tient en une ligne de citation (titre en lien, auteur·e, émetteur, date, format) suivie de « **Pourquoi cette source ?** ».

## 3. Architecture du site

```
content/
├── _index.md                  # Accueil
├── a-propos/
│   └── index.md               # À propos (page longue, sections ancrées)
└── articles/
    ├── _index.md              # Liste des articles + filtres
    ├── systeme-de-veille.md
    ├── apprendre-avec-les-llm.md
    ├── signal-research-in-the-loop.md
    ├── signal-hidden-costs-ai-ux-research.md
    ├── signal-six-key-reasons-user-research.md
    ├── signal-forklift-to-pick-a-daisy.md   # S4, ajouté le 20 décembre 2026
    └── signal-find-the-sludge.md            # S5, ajouté le 22 décembre 2026
```

Menu principal : **Accueil · Articles · À propos**.

### 3.1 Accueil
Page plein écran (`layouts/home.html`) : à gauche le texte, à droite la photo de Romain seule, sur fond blanc (léger fondu en bas). **Pas d'ikigai sur l'accueil** (décision de Romain du 14 décembre 2026 : l'ikigai vit dans À propos). Une phrase unique « Hey, moi c'est Romain. », une courte description, deux boutons pilule : « Lire la veille » (→ Articles) et « À propos ». Pas de liste d'articles sur l'accueil.
- Photo : source détourée `assets/images/photo-romain.webp` (non publiée). Les versions publiées `photo-romain-760.webp` et `photo-romain-1520.webp` (srcset) sont **préparées hors Hugo avec Pillow**, car l'édition standard de Hugo n'encode pas le WebP. Pour changer de photo : recadrer le vide du haut, redimensionner en 760 et 1520 px de large, WebP qualité 80 avec transparence.
- **En-tête sans titre de site** (décision de Romain du 14 décembre 2026) : seul le menu, aligné à droite. Masqué en CSS (`.header-nav .logo`).
- Toutes les pages sont en **pleine largeur** (marges latérales fluides `--edge`), contenu aligné à gauche, texte compris.

### 3.1 bis Liste des articles
`layouts/articles/list.html` + `layouts/_partials/article_row.html`, page en pleine largeur alignée à gauche (décision de Romain du 14 décembre 2026) :
- **au-dessus de la liste, un panneau de filtres** (pas sur le côté, décision de Romain du 14 décembre 2026) : les groupes côte à côte en colonnes (6 sur grand écran), un groupe par facette (`<fieldset>`), avec son nom et une courte question d'aide (`question` dans `data/taxonomie.yaml`), et de **vraies cases à cocher**. À côté de chaque case, le nombre d'articles qu'on obtiendrait en la cochant ; une case qui mènerait à 0 article est grisée. Seules les valeurs utilisées par au moins un article sont proposées (la liste complète est sur À propos). Sur mobile, le panneau est replié dans un bouton « Filtrer les articles » avec le nombre de filtres actifs.
- **en dessous, la liste** (pas de cartes) : au-dessus, « n articles sur 5 » et les filtres actifs en pastilles marine retirables (×), plus « Tout effacer ». Chaque ligne = date · catégorie (point de couleur) · temps de lecture, **titre en gras**, deux premières lignes, tags.
- Règle (JS vanilla `assets/js/filtres.js`) : une catégorie par article, mais plusieurs cochables pour filtrer ; « ou » dans une facette, « et » entre facettes, ce qui permet le parcours d'exemple Recherche utilisateur + Intégration IA + Méthode. Sans JS, le panneau est caché et remplacé par des liens vers `/categories/` et `/tags/`. Pas d'icône RSS ni de fil d'Ariane sur cette page.
- Les signaux ont un champ `summary` égal à `description`, sinon l'extrait commencerait par la section Source.

### 3.2 À propos
Une seule page, en pleine largeur, alignée à gauche, avec des ancres pour chaque section. Mise en page (décision de Romain du 14 décembre 2026) :
- sommaire en **barre de pilules** « Sur cette page » sous le titre (sections H2 seulement), pilules étirées sur toute la largeur, jamais en colonne latérale ;
- un **filet fin** au-dessus de chaque H2 pour séparer les sections ;
- ikigai : **un grand schéma à quatre cercles** (décision de Romain du 14 décembre 2026) qui contient tout le contenu du board : les éléments de chaque cercle dans sa zone propre, Passion · Mission · Profession · Vocation dans les croisements, la phrase centrale en pastille marine. Les noms des cercles (« Ce que j'aime »…) sont posés **à l'extérieur** des cercles. Tailles proportionnelles au schéma (requête de conteneur) ; sous 1020 px de large, repli en cartes (centre en premier). Schéma centré sur la page. Shortcode `ikigai`, données `data/ikigai.yaml`.

Sections, dans cet ordre :
1. **Mon ikigai**
2. **Ma fiche de domaine** : domaine, mots-clés, sous-domaines, pourquoi
3. **Taxonomie** : catégories et tags (liste contrôlée)
4. **Système de classification** : facettes, et le parcours d'exemple
5. **À propos de moi** : profil court (étudiant en ingénierie des médias à la HEIG-VD, intérêts pro), contenu à valider par Romain
6. **Comment j'ai fait ce site**, dont le **choix du thème**
7. **Pourquoi Hugo** (frugalité et longévité)
8. **Dette technique**

### 3.3 Articles
Deux articles de fond, puis un article par signal externe.

- `systeme-de-veille.md` : **Article 0, titré « Mon système de veille »** (décision de Romain du 14 décembre 2026 : pas de section routine, le mot est retiré du titre). Contenu : canaux, émetteurs avec liens, pourquoi ces sources (3 critères en H3 + chambre d'écho), méthode de suivi (mail, prompt Claude, visite des émetteurs et sites, tri, analyse). `weight: 1`, pour qu'il apparaisse en premier.
- `apprendre-avec-les-llm.md` : **Article 1, « Apprendre avec les LLM dans mon domaine »**. C'est un **article de réflexion personnelle** qui doit répondre à la question du cours : *Comment utiliser intelligemment les LLM pour me former dans mon domaine ?* `weight: 2`. Plan imposé par les slides :
  1. **Quels dangers** à utiliser Claude, ChatGPT, etc. pour me former ? Dépendance (au lieu de l'auto-réflexion), moindre effort (des réponses immédiates qui court-circuitent la recherche), biais et inexactitudes non vérifiées. L'analogie du GPS, qui nous a fait perdre le besoin de savoir nous orienter.
  2. **Quelles techniques** pour m'assurer d'apprendre ? S'appuyer sur les modes d'apprentissage du cours : répétition, essais-erreurs, réflexion et auto-évaluation, observation et imitation, collaboration.
  3. **Comment les mettre en œuvre** concrètement en UX research × IA ?
  4. **Quel constat actuel** sur ma propre formation ?
  - Faire le lien avec S1 (« Brain first, AI second », le *de-skilling*). La partie personnelle (constat, pratiques réelles) doit venir de Romain : la laisser en `TODO` si elle manque.
- **Articles « signal »**, toujours avec ces quatre sections H2, dans cet ordre exact (critères C4–C6) :
  1. `## Source` : titre, auteur·e, émetteur, date, format, lien, et **pourquoi j'ai retenu cette source** (fiabilité de l'émetteur, lien avec le domaine).
  2. `## Résumé` : **un seul paragraphe** (environ 80 à 120 mots) qui dit de quoi parle le signal et quelle est sa thèse principale. Entièrement reformulé, neutre, sans avis personnel. Au plus une citation courte (moins de 15 mots), entre guillemets. Le lecteur doit comprendre le signal sans l'avoir lu.
  3. `## Ce que j'en ai appris` : ce que le signal change **pour moi et pour mon domaine** (UX research × IA). C'est ici que se trouve le **regard personnel et argumenté** : accord ou désaccord, limites, liens avec les autres signaux. Ne pas répéter le résumé.
  4. `## Comment utiliser et mobiliser ce signal dans le futur` : contextes concrets (quel projet, quelle phase UX, quel type de client, à quel moment).
  - Le résumé dit **ce que dit la source**. « Ce que j'en ai appris » dit **ce que j'en pense et ce que j'en retiens**. Les deux ne doivent jamais se mélanger.
  - Le champ `description` du *front matter* reprend la première phrase du résumé. Le thème l'affiche dans la liste des articles et la balise meta.

### Archétype pour les signaux : `archetypes/signal.md`
```markdown
---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
description: ""
categories: []        # UNE seule valeur, voir §4
tags: []              # liste contrôlée, voir §4
source:
  titre: ""
  auteur: ""
  emetteur: ""
  url: ""
  format: ""          # texte | audio | vidéo | événement
signal_phare: false
---

## Source

## Résumé

## Ce que j'en ai appris

## Comment utiliser et mobiliser ce signal dans le futur
```
Création : `hugo new content --kind signal articles\signal-xxx.md`

---

## 4. Taxonomie et classification (à respecter strictement)

Classification **à facettes** (choix « option A »), traduite dans Hugo en **catégories et tags**.

```toml
# hugo.toml
[taxonomies]
  category = "categories"
  tag = "tags"
```

### Catégorie : exclusive, une seule par article
| Catégorie |
|---|
| Recherche utilisateur |
| Conception |
| Intégration IA |
| Accompagnement |

Les articles de fond (système de veille, LLM) prennent la catégorie la plus pertinente. Ne jamais en mettre deux.

### Tags : ouverts, plusieurs par article, **liste contrôlée**
| Facette | Tags autorisés |
|---|---|
| Nature | `actualité` `étude` `méthode` `outil` `opinion` |
| Média | `texte` `audio` `vidéo` `événement` |
| Périodicité | `temps-réel` `hebdo` `mensuel` `ponctuel` |
| Émetteur | `institution` `entreprise` `expert` `communauté` |
| Mots-clés libres | `observation` `confiance` `de-skilling` `agents-IA` `instrumentation` |

- **Ne jamais créer un tag hors de cette liste** sans l'accord de Romain. Si un nouveau mot-clé libre est validé, l'ajouter ici.
- Un article « signal » doit avoir au moins un tag dans chacune des facettes Nature, Média, Périodicité et Émetteur.
- Filtrage côté client **en place** (§3.1 bis) : il lit les attributs `data-categorie` / `data-tags` de la liste rendue au build, donc pas besoin d'`index.json`. Sans JS, les pages `/categories/…` et `/tags/…` suffisent.
- **Source unique de la liste contrôlée : `data/taxonomie.yaml`** (filtres et page À propos). Ajouter un tag = l'ajouter ici *et* dans ce fichier.

### Parcours d'exemple (à reprendre dans « À propos »)
Besoin : préparer des entretiens utilisateurs assistés par l'IA
→ Filtre 1 : Thème = Recherche utilisateur
→ Filtre 2 : + Thème = Intégration IA
→ Filtre 3 : + Nature = Méthode / tuto
→ Résultat : article NN/g « AI Interviewers » (Texte · Hebdo · Entreprise)

---

## 5. Contenu source (board FigJam « LabVeilTech_Livrables_1 »)

**Règle de rédaction** : écrire uniquement à partir de ce qui suit. Si une information manque (URL exacte, date, citation), mettre un `<!-- TODO Romain : … -->` plutôt que l'inventer. Ton : à la première personne, direct, factuel, sans jargon gratuit. Les citations d'une source restent courtes (moins de 15 mots) ; le reste est reformulé.

### 5.1 Ikigai
- **Ce que j'aime** : sport et lecture ; développement de solutions ; graphisme, creuser l'utilisation de l'IA, branding.
- **Ce dont le monde a besoin** : remédier au manque d'accès et de connaissances ; des gens motivés qui comprennent les outils ; se démarquer ; favoriser l'identification à des entités.
- **Ce pour quoi je suis doué** : organisation, esprit critique, trouver des solutions ; UX/UI ; prendre le temps de creuser, curiosité ; rôles naturels : overview, orga, pitch, sens du message.
- **Ce pour quoi je peux être payé** : branding, graphisme, développement ; UX. Projet de vie : être salarié et mener des projets perso à côté.
- **Passion** : projet digital qui fait sens (branding, UX, IA, graphisme) ; réduction des pains.
- **Mission** : accompagner les gens, aider à se démarquer, creuser et trouver des solutions.
- **Profession** : comprendre un brief avec une vision 360 ; organiser une équipe.
- **Vocation** : aider les gens à comprendre ; faciliter l'accès et créer des solutions qui font sens dans un contexte.
- **Centre de l'ikigai** : *Comprendre la personne et produire une solution adaptée.*
- Profil en T : Expertise · Communication · Management · Technique.

### 5.2 Fiche de domaine
- **Domaine** : production de solutions numériques intégrant l'IA, à partir de la compréhension des humains, en les accompagnant dans leur usage.
- **User Experience** : centrée sur la compréhension des besoins, par immersion pour comprendre l'humain.
- **Pôles** : comprendre (entretiens, observations) → définir (personas, jobs to be done) → concevoir → tester (tests, A/B testing) → adapter (vocal, maintenance).
- **Industrie** : intégration de l'IA, sport et PME.
- **Mots-clés** : besoin, user research, observation, parcours utilisateurs, user centric, accompagnement, compréhension, freins.
- **Sous-domaines** :
  - Recherche utilisateur : observation, entretiens, job to be done, besoins
  - Conception : interfaces, prototypage, accessibilité
  - Intégration IA : interfaces, itérations, idéation, automatisation
  - Accompagnement : échange, formation, adaptation
- **Pourquoi** : c'est le croisement de deux facettes de mes études qui me plaisent, la compréhension des utilisateurs et la conception de systèmes sur mesure. J'ai volontairement exclu le graphisme et le branding pour me spécialiser d'abord dans la compréhension de l'humain. L'IA me permet d'itérer et d'idéer plus vite, donc d'accélérer le développement et de proposer des solutions adaptées.

### 5.3 Système de veille (pour `systeme-de-veille.md`)
**Canaux et sources** :
- Réseaux sociaux : @janm_ux, @getintoai (Instagram) ; GenAI Works (LinkedIn)
- Plateformes : Medium, The Framework
- Vidéos : UXtweak (YouTube), Kevin Liang / Zero to UX (YouTube)
- Articles : uxraspberry (Medium), NN/g, articles « AI » (nngroup.com/topic/ai)
- Podcasts : UX Research Geeks (UXtweak), NN/g podcast
- Newsletters : UX Collective, NN/g, User Weekly ; Blog du Modérateur (IA)
- Événements : Webmardi (webmardi.ch), UX Schweiz Romandie (Meetup)
- Agrégateurs : Muzli, UX Collective
- Prompt/search : récap de veille automatisé avec Claude (tâche planifiée)
- Personnes : Martin Jordan, Jan Ahrend (User Weekly), Jared Spool

**Émetteurs suivis** : Martin Jordan (portfolio, LinkedIn, Mastodon) ; Jan Ahrend (portfolio, LinkedIn, newsletter) ; Nielsen Norman Group (site, podcast, articles axés IA) ; PAIR by Google (site, outils, guidebook) ; Stanford HAI (site, rapports) ; ISO 9241 (norme).

### 5.4 Les 3 signaux

**S3 · Research-In-The-Loop: How UXR Adapts to Development at AI Speed (NN/g)**, signal phare
- Catégorie : Intégration IA. Tags : `texte` `opinion` `entreprise` `ponctuel` `instrumentation`. `signal_phare: true`
- Appris :
  - On livre d'abord et on corrige ensuite, parce que coder ne coûte presque plus rien. Mais les données d'une mise en ligne montrent ce que font les utilisateurs, pas pourquoi ils le font.
  - L'IA rend aussi la recherche moins coûteuse : un agent construit les outils de mesure en même temps que la fonctionnalité.
  - Boucle : Spécifier → Construire et instrumenter → Publier → Évaluer, puis on recommence.
  - La spec gagne une dimension : elle contient aussi des exigences liées aux utilisateurs, pas seulement au produit.
- URL : https://www.nngroup.com/articles/research-in-the-loop/ (Tony Alicea, 13 novembre 2026)

**S1 · The Hidden Costs of AI in UX Research, Thorsten Jonas (UX Research Geeks #80, UXtweak)**
- Catégorie : Intégration IA. Tags : `audio` `opinion` `expert` `ponctuel` `de-skilling`
- Appris :
  - « Brain first, AI second » : comprendre le problème, réunir les équipes et explorer le processus avant de solliciter l'IA.
  - Ne pas court-circuiter le processus : l'IA pousse vers l'output rapide, alors que la qualité vient du cheminement et des échanges humains.
  - Compter le temps de cadrage et de vérification : le gain de temps apparent est à nuancer.
  - Adopter une vision systémique et protéger l'autonomie des utilisateurs : regarder les impacts sur tout l'écosystème, pas seulement sur l'utilisateur.
- URL : https://www.uxtweak.com/guides/podcast/thorsten-jonas-hidden-costs-of-ai-in-ux/ (épisode 80, 20 novembre 2026 ; Spotify https://open.spotify.com/episode/4lHvHNukTFyUTzwCwKpt0I ; YouTube https://www.youtube.com/watch?v=e0q0JY3JQag)

**S2 · Six Key Reasons User Research Drives AI Product Success, Juhee Dubey (Medium, Bootcamp)**
- Catégorie : Recherche utilisateur. Tags : `texte` `opinion` `expert` `ponctuel` `confiance`
- Appris :
  - On ne peut pas dissocier échec technique et échec humain : un modèle imparfait combiné à des attentes mal calibrées donne un échec amplifié.
  - La confiance se conçoit : contrôle laissé à l'utilisateur (annuler, corriger) et transparence sur le niveau de certitude.
  - Il n'y a pas d'explication universelle : elle doit s'adapter au profil et au contexte, d'où le besoin de recherche.
  - La recherche doit être continue, pas seulement au départ. Lien direct avec S3.
- URL : https://medium.com/design-bootcamp/six-key-reasons-user-research-drives-ai-product-success-690daf274895 `<!-- TODO Romain : date de publication -->`

**S4 · A forklift to pick a daisy (UX Collective)**, ajouté le 20 décembre 2026, reçu par la newsletter UX Collective
- Catégorie : Intégration IA. Tags : `texte` `opinion` `expert` `ponctuel` (aucun mot-clé libre de la liste ne convient).
- Thèse (selon Romain) : on construit toujours plus et plus compliqué, sans revenir aux fonctionnalités de base ni au besoin UX premier.
- Appris (Romain) : rester attentif dans le conseil (fonctionnalités séduisantes ou imposées par les géants de la tech) ; simplicité et efficacité ; difficulté de revenir en arrière, question d'éthique ; dans ses applis, garder le besoin primaire, se demander si l'outil est nécessaire, sinon outils open source ou communautaires.
- URL : https://uxdesign.cc/a-forklift-to-pick-a-daisy-5e3664708204. Auteur : Jon Sabutis (confirmé par le texte de l'article collé par Romain le 20 décembre 2026). Newsletter UX Collective du 14 décembre 2026 (Fabricio Teixeira). `<!-- TODO Romain : date de publication -->`

**S5 · Find the Sludge: Designing Easier Decisions (NN/g UX Podcast, vidéo YouTube)**, ajouté le 22 décembre 2026, reçu par la newsletter NN/g
- Tanner Kohler, animé par Therese Fessenden. Catégorie : Conception. Tags : `méthode` `vidéo` `ponctuel` `entreprise` `confiance`.
- Notes de Romain : tout n'est pas voulu par tout le monde ; décider sans influencer ni séduire (nuancé : NN/g assume l'architecture de choix, l'enjeu est l'intérêt durable) ; experts vs débutants ; proposer une nouvelle feature sans insister, à qui la proposer ; l'objectif compte (nuancé : enjeu et contexte de la décision, conversion court terme vs long terme). Objectif commercial (formation Persuasive and Emotional Design, rapport Helping Users Make Decisions).
- `<!-- TODO Romain : lien YouTube et date de publication -->`

Les points « Appris » ci-dessus servent de matière à la fois au `## Résumé` (ce que dit la source) et à `## Ce que j'en ai appris` (ce que j'en retiens). Pour le résumé, vérifier le contenu sur la source elle-même quand c'est possible, sinon marquer `<!-- À vérifier sur la source -->`. La partie « avis personnel » de « Ce que j'en ai appris » et la section « Comment utiliser et mobiliser ce signal dans le futur » ne sont **pas** sur le board. Les proposer en brouillon, en partant des projets et du domaine de Romain, et les marquer `<!-- À valider par Romain -->`.

---

## 6. Section « À propos » : éléments techniques

- **Comment j'ai fait ce site** : les 4 étapes d'un SSG vues au cours (contenu en `.md` → thème → compilation → déploiement). Hugo et le thème PaperMod en submodule, surcharges dans `layouts/` et `assets/`, taxonomies Hugo pour la classification, repo GitHub et **pipeline GitHub Actions → branche `gh-pages`**, développement assisté par Claude Code avec ce fichier comme cadre. Ajouter le **socle technologique** : hébergement web (OS, serveur web, gérés par GitHub Pages) ; génération du HTML (OS, application Hugo, sur le runner GitHub) ; stockage de la source du contenu (Git).
- **Choix du thème** : justifier PaperMod avec les critères du cours. **Cohérence avec le domaine**, **communauté**, **dépendances** (pas de jQuery, de Bootstrap ni de Sass ; pas de chaîne de build JS), **design**, **quantité de code**, **derniers commits**. Les vérifier sur le repo du thème avant de les écrire (pas de chiffres inventés).
- **Pourquoi Hugo** (critères T1 et T2) : présenter les arguments en deux blocs explicites, factuellement, sans superlatifs, et sourcer les chiffres éventuels.
  - **Frugalité** : pages HTML pré-générées, pas de serveur applicatif ni de base de données qui tournent en continu, peu ou pas de JS, aucun tracker, police auto-hébergée unique. Résultat : pages légères, peu de requêtes, faible consommation à l'affichage. Indiquer le poids réel de la page d'accueil, mesuré par exemple avec les DevTools.
  - **Longévité** : contenu en Markdown, un format ouvert lisible sans outil ; HTML statique qui restera lisible longtemps ; un seul binaire Hugo, sans chaîne de dépendances npm ; historique complet dans Git ; site facile à migrer (n'importe quel hébergeur statique) ; pas de mises à jour de sécurité d'un CMS à suivre.
  - Les 4 bénéfices d'un site statique vus au cours : **sécurité, performances, simplicité** (une fois généré, il n'y a que du HTML/CSS/JS) et **résilience** (un site généré se conserve indéfiniment). Sources citées dans les slides, à mettre en lien : gohugo.io/about/benefits, jamstack.org/generators/hugo, dev.to/chrisrhymes « Why use a static site generator », dotcms.com « The resurgence of static ».
  - Hugo est écrit en Go et pensé pour la vitesse.
  - Taxonomies natives qui correspondent directement à la classification par catégories et tags.
  - Limites honnêtes : dépendance au thème, besoin de connaissances techniques pour publier, version de Hugo à épingler.
- **Dette technique** : la présenter avec le cadre du cours, d'après Bastien Jaillot, *La dette technique* (Le train de 13h37, 2015) et le *Technical Debt Quadrant* de Martin Fowler.
  - Sur la page, ne pas citer la source (décision de Romain du 26 décembre 2026).
  - Définition : l'accumulation des risques pris au fil des phases techniques d'un projet. Elle est inévitable ; l'enjeu est de faire ses choix en connaissance de cause, avec honnêteté intellectuelle.
  - **Pour chaque dette, indiquer son type** : involontaire · négligence volontaire · assumée · inévitable.
  - Répondre à la question du cours : *quelle dette ai-je contractée en mettant ce site en place ?* (SSG, thème, versions, hébergement, pipeline)
  - Montrer comment je la préviens, avec les leviers du cours : aller à l'essentiel, mesurer, revue, **automatiser** (la GitHub Action), **documenter** (ce CLAUDE.md, la page À propos).
  - Liste à tenir à jour ici et dans la page :
  - [ ] *Inévitable* : version de Hugo figée dans la pipeline (0.170.0). Dans 2 ans, elle sera dépassée.
  - [ ] *Inévitable* : thème en submodule. Sera-t-il encore maintenu ? Ses mises à jour peuvent casser les surcharges.
  - [ ] *Inévitable* : actions GitHub épinglées par version majeure (`@v3`, `@v4`), donc dépendance à peaceiris et à GitHub.
  - [ ] *Assumée* : police Geist auto-hébergée (OFL), mises à jour non suivies automatiquement.
  - [ ] *Assumée* : dark mode désactivé, faute d'une déclinaison de la charte.
  - [ ] *Assumée* : filtres de la page Articles dépendants de JS ; sans JS, seules les pages de taxonomie Hugo.
  - [ ] *Assumée* : photo de l'accueil préparée à la main (Pillow), Hugo standard n'encodant pas le WebP.
  - [ ] *Assumée* : projet dans un dossier OneDrive, avec un risque de conflits de synchronisation.
  - [x] URLs exactes des signaux S1, S2, S3 (S1 et S2 retrouvées le 14 décembre 2026 via le board FigJam et le site UXtweak).
  - [ ] *Involontaire* : date de publication de S2 (Medium) à compléter.
  - Éviter aussi la **sur-qualité**, qui est une dette elle aussi : pas de fonctionnalités inutiles sur un blog simple.

---

## 7. Façon de travailler (pour Claude)

- Toujours en **français** (contenu, commits, commentaires).
- Avant toute modification de layout : lire le fichier équivalent dans `themes/PaperMod/`.
- Après chaque changement : lancer `hugo --gc --minify` et corriger les erreurs et les WARN.
- Ne jamais inventer de contenu factuel (citations, chiffres, URLs, dates) : utiliser des `TODO`.
- Petits commits ciblés, au format `type: description` (ex. `feat: page à propos`, `style: couleurs charte`, `content: signal NN/g`).
- Si une demande contredit la règle n°1 (statique), le signaler et proposer une alternative statique.
- À la fin d'une tâche, indiquer en une ligne quels critères de la grille (C1–C6, T1–T4) elle fait avancer, et ce qui manque encore.
