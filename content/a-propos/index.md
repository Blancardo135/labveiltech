---
title: "À propos"
description: "Mon domaine de veille, ma façon de classer l'information et la manière dont ce site est construit."
ShowReadingTime: false
ShowBreadCrumbs: false
ShowPostNavLinks: false
ShowToc: true
TocOpen: true
hideAuthor: true
---

Ce site est ma veille technologique pour le cours LabVeilTech (HEIG-VD). Mon domaine : **la recherche utilisateur (UX research) et l'intégration de l'IA**. Cette page explique pourquoi j'ai choisi ce domaine, comment j'organise ma veille et comment le site est fait.
{.page-intro}

## Mon ikigai {#ikigai}

Mon domaine part de mon ikigai : ce que j'aime, ce pour quoi je suis doué, ce dont le monde a besoin et ce pour quoi je peux être payé. Au centre, la phrase qui guide toute ma veille.

{{< ikigai >}}

## Ma fiche de domaine {#fiche-de-domaine}

> La production de solutions numériques intégrant l'IA, à partir de la compréhension des humains, en les accompagnant dans leur usage.

L'**user experience**, telle que je la pratique, est centrée sur la compréhension des besoins, par immersion, pour comprendre l'humain. Elle suit cinq pôles :

1. **Comprendre** : entretiens, observations
2. **Définir** : personas, *jobs to be done*
3. **Concevoir**
4. **Tester** : tests utilisateurs, A/B testing
5. **Adapter** : vocal, maintenance
{.etapes}

### Quatre sous-domaines

{{< cartes >}}
{{< carte titre="Recherche utilisateur" couleur="monde" >}}
Observation, entretiens, *jobs to be done*, besoins.
{{< /carte >}}
{{< carte titre="Conception" couleur="talent" >}}
Interfaces, prototypage, accessibilité.
{{< /carte >}}
{{< carte titre="Intégration IA" couleur="amour" >}}
Interfaces, itérations, idéation, automatisation.
{{< /carte >}}
{{< carte titre="Accompagnement" couleur="metier" >}}
Échange, formation, adaptation.
{{< /carte >}}
{{< /cartes >}}

{{< cartes >}}
{{< carte titre="Industries visées" >}}
L'intégration de l'IA, le sport et les PME.
{{< /carte >}}
{{< carte titre="Mots-clés" >}}
Besoin · user research · observation · parcours utilisateurs · user centric · accompagnement · compréhension · freins.
{{< /carte >}}
{{< /cartes >}}

### Pourquoi ce domaine

C'est le croisement de deux facettes de mes études qui me plaisent : la compréhension des utilisateurs et la conception de systèmes sur mesure. J'ai volontairement exclu le graphisme et le branding, pour me spécialiser d'abord dans la compréhension de l'humain. L'IA me permet d'itérer et d'idéer plus vite, donc d'accélérer le développement et de proposer des solutions adaptées.

## Taxonomie {#taxonomie}

Chaque article est classé avec deux outils complémentaires : une **catégorie**, qui reprend les sous-domaines, et des **tags**, choisis dans une liste contrôlée organisée en facettes.

{{< taxonomie >}}

**À quoi ça sert pour ma veille.** La catégorie répond à la question « de quelle partie de mon domaine ça parle ? » et évite qu'un contenu soit rangé à deux endroits. Les tags répondent à « de quel type de contenu s'agit-il ? » : je retrouve par exemple toutes les méthodes, ou tout ce qui vient d'une entreprise de référence. La liste contrôlée empêche que les tags se multiplient et deviennent inutilisables.

## Système de classification {#systeme-de-classification}

La taxonomie forme une **classification à facettes** : au lieu d'un seul arbre de dossiers, chaque contenu est décrit selon plusieurs axes indépendants (thème, nature, média, périodicité, émetteur, plus quelques mots-clés libres). On combine ensuite ces axes pour filtrer, dans les [filtres de la page Articles](../articles/) : plusieurs valeurs cochées dans une même facette s'additionnent (« ou »), et les facettes se combinent entre elles (« et »).

Les articles « signal » ont toujours une valeur dans chacune des facettes Nature, Média, Périodicité et Émetteur. Les deux articles de fond (mon système de veille, apprendre avec les LLM) ne viennent pas d'une source extérieure : ils n'ont qu'un thème, une nature et parfois un mot-clé libre.

**Parcours d'exemple.** Mon besoin : avant un projet, relire les avis de praticiens indépendants sur l'usage de l'IA en UX.

1. **Filtre 1** : thème = Intégration IA (4 articles)
2. **Filtre 2** : + émetteur = expert (2 articles)
3. **Résultat** : le signal de Thorsten Jonas sur les coûts cachés de l'IA et celui de Jon Sabutis, « A forklift to pick a daisy »
{.etapes}

## À propos de moi {#a-propos-de-moi}

<!-- À valider par Romain : profil court, à compléter et corriger. -->

Je m'appelle Romain Blanchard et j'étudie l'ingénierie des médias à la HEIG-VD. Ce qui m'intéresse, c'est de comprendre les gens pour leur proposer des solutions numériques qui font sens dans leur contexte : la recherche utilisateur, l'UX/UI et l'intégration de l'IA. J'aime organiser, creuser un sujet et défendre une idée.

<!-- TODO Romain : ajouter tes intérêts professionnels concrets, tes projets, le lien vers ton portfolio romainblanchard.ch si tu le souhaites. -->

## Comment j'ai fait ce site {#comment-jai-fait-ce-site}

Le site est produit par un **générateur de site statique** (SSG), en quatre étapes :

1. **Contenu** : chaque page est écrite en Markdown, avec ses métadonnées (catégorie, tags, source).
2. **Thème** : PaperMod donne la mise en page, que je personnalise sans le modifier.
3. **Compilation** : Hugo transforme le Markdown et le thème en HTML, CSS et un peu de JavaScript.
4. **Déploiement** : les fichiers générés sont publiés sur GitHub Pages, automatiquement à chaque push.
{.etapes}

**Personnalisation.** Le thème est installé comme *submodule* git : je ne touche jamais à ses fichiers. Mes ajustements sont des **surcharges** à la racine du projet : la charte (couleurs, police Geist) dans `assets/css/extended/`, l'accueil, la liste d'articles, la navigation des articles et les blocs de cette page (ikigai, filtres, cartes) dans `layouts/`, le script des filtres dans `assets/js/`, et les données dans `data/` : `taxonomie.yaml` alimente à la fois les filtres et cette page, `ikigai.yaml` le schéma de l'ikigai. La classification utilise les **taxonomies** natives de Hugo.

### Le pipeline de publication (CI/CD)

Le code source est sur GitHub, dans le dépôt [`labveiltech`](https://github.com/Blancardo135/labveiltech). À chaque `push` sur la branche `main`, une **GitHub Action** automatise cinq étapes :

1. **Nouvelle version** : un push sur `main` déclenche le workflow (`.github/workflows/gh-pages.yml`).
2. **Récupérer le code** : le dépôt et le thème (submodule) sont téléchargés sur une machine Ubuntu de GitHub.
3. **Installer les outils** : l'action `peaceiris/actions-hugo` installe Hugo, en version fixée (0.170.0, la même qu'en local).
4. **Générer le site** : `hugo --gc --minify` produit le dossier `public/`.
5. **Publier** : l'action `peaceiris/actions-gh-pages` pousse `public/` sur la branche `gh-pages`, que GitHub Pages sert sur [blancardo135.github.io/labveiltech](https://blancardo135.github.io/labveiltech/).
{.etapes}

{{< cartes >}}
{{< carte titre="Ce que ça apporte" >}}
Je n'ai qu'à écrire et pousser : la mise en ligne est automatique, identique à chaque fois et tracée dans l'historique.
{{< /carte >}}
{{< carte titre="Les limites" >}}
Je dépends de GitHub (Actions et Pages), et Pages gratuit impose un dépôt public. Si le build échoue, le site n'est pas mis à jour tant que l'erreur n'est pas corrigée.
{{< /carte >}}
{{< /cartes >}}

### Le socle technologique

{{< socle >}}

Le développement a été assisté par Claude Code, avec un fichier `CLAUDE.md` qui fixe les règles du projet (site 100 % statique, charte, taxonomie, structure des articles).

### Le choix du thème : PaperMod

J'ai choisi [PaperMod](https://github.com/adityatelange/hugo-PaperMod) selon les critères vus au cours (relevés le 14 décembre 2026) :

{{< cartes >}}
{{< carte titre="Cohérence avec le domaine" >}}
Un thème de blog sobre, centré sur la lecture, avec une page par catégorie et par tag : il met en avant le contenu et la classification.
{{< /carte >}}
{{< carte titre="Communauté" >}}
Environ 14 100 étoiles et 3 400 forks sur GitHub : l'un des thèmes Hugo les plus utilisés, donc documenté et testé.
{{< /carte >}}
{{< carte titre="Dépendances" >}}
Ni jQuery, ni Bootstrap, ni Sass. Le README annonce « zero JS build dependencies ». L'édition standard de Hugo suffit.
{{< /carte >}}
{{< carte titre="Design" >}}
Minimaliste, lisible, responsive, avec des variables CSS faciles à remapper sur ma charte.
{{< /carte >}}
{{< carte titre="Quantité de code" >}}
Environ 70 fichiers de gabarits et de styles : assez petit pour que je puisse lire ce que je surcharge.
{{< /carte >}}
{{< carte titre="Derniers commits" >}}
1 265 commits, le dernier le 13 décembre 2026 : le thème est activement maintenu. Licence MIT.
{{< /carte >}}
{{< /cartes >}}

Il demande Hugo 0.158.0 au minimum ; j'utilise la version 0.170.0.

## Pourquoi Hugo {#pourquoi-hugo}

[Hugo](https://gohugo.io/) est un générateur de site statique écrit en Go et pensé pour la vitesse. Ses taxonomies natives correspondent directement à ma classification par catégories et tags.

{{< cartes >}}
{{< carte titre="Frugalité" couleur="amour" >}}
- Les pages HTML sont **générées une fois**, au build. Aucun serveur applicatif ni base de données ne tourne en continu.
- **Peu de JavaScript** (le script des filtres et deux petits scripts du thème), aucun tracker, aucun CDN : la seule police (Geist) est hébergée avec le site, en un fichier de 29 Ko.
- La page d'accueil pèse **environ 157 Ko (130 Ko transférés), en 5 requêtes** : HTML, feuille de style, police, icône et photo. La photo (90 Ko, WebP) en représente la plus grosse part. Mesure sur le build du 14 décembre 2026.
<!-- TODO Romain : confirmer avec l'onglet Réseau des DevTools une fois en ligne. -->
{{< /carte >}}
{{< carte titre="Longévité" couleur="monde" >}}
- Contenu en **Markdown**, un format ouvert lisible sans outil.
- **HTML statique**, lisible par les navigateurs pendant très longtemps.
- **Un seul binaire** Hugo, sans dépendances npm à maintenir. Seul le thème vient de l'extérieur, en submodule.
- Historique complet dans **Git** ; migration facile vers n'importe quel hébergeur statique ; aucun CMS à mettre à jour.
{{< /carte >}}
{{< /cartes >}}

### Les quatre bénéfices d'un site statique

{{< cartes >}}
{{< carte titre="Sécurité" >}}
Pas de base de données ni de code exécuté côté serveur : beaucoup moins de surface d'attaque.
{{< /carte >}}
{{< carte titre="Performances" >}}
Le serveur n'envoie que des fichiers déjà prêts.
{{< /carte >}}
{{< carte titre="Simplicité" >}}
Une fois généré, le site n'est que du HTML, du CSS et du JavaScript.
{{< /carte >}}
{{< carte titre="Résilience" >}}
Un site généré se conserve indéfiniment.
{{< /carte >}}
{{< /cartes >}}

Sources : [Hugo, « Benefits of static site generators »](https://gohugo.io/about/benefits/) · [Jamstack, « Hugo »](https://jamstack.org/generators/hugo/) · [Chris Rhymes, « Why use a static site generator »](https://dev.to/chrisrhymes) · [dotCMS, « The resurgence of static »](https://www.dotcms.com/)
<!-- TODO Romain : remplacer les deux derniers liens par les URLs exactes des articles cités dans les slides. -->

### Limites

- Je dépends d'un **thème** externe : s'il évolue, mes surcharges peuvent casser.
- Publier demande des **connaissances techniques** (Markdown, Git), contrairement à un CMS avec une interface.
- La **version de Hugo** doit être épinglée dans le pipeline, et mise à jour de temps en temps.

## Dette technique {#dette-technique}

La dette technique, c'est l'accumulation des risques pris au fil des choix techniques d'un projet. Elle est inévitable : l'enjeu est de faire ses choix en connaissance de cause, avec honnêteté intellectuelle. Je classe chaque dette selon son type : involontaire, négligence volontaire, assumée ou inévitable.

**Quelle dette ai-je contractée en mettant ce site en place ?**

| Dette | Type |
|---|---|
| La version de Hugo est figée dans le pipeline (0.170.0). Dans deux ans, elle sera dépassée. | Inévitable |
| Le thème est un submodule : sera-t-il encore maintenu ? Ses mises à jour peuvent casser mes surcharges. | Inévitable |
| Les actions GitHub sont épinglées par version majeure (`@v3`, `@v4`) : je dépends de peaceiris et de GitHub. | Inévitable |
| La police Geist (licence libre OFL) est hébergée dans le dépôt : ses mises à jour ne sont pas suivies automatiquement. | Assumée |
| Le mode sombre est désactivé, faute d'une déclinaison de la charte. | Assumée |
| Les filtres de la page Articles demandent JavaScript ; sans lui, seules les pages de catégorie et de tag sont disponibles. | Assumée |
| La photo de l'accueil est préparée à la main (Pillow), car l'édition standard de Hugo n'encode pas le WebP. | Assumée |
| Le projet est stocké dans un dossier OneDrive, avec un risque de conflits de synchronisation. | Assumée |
| Il manque les dates de publication de trois signaux (Juhee Dubey, Jon Sabutis, NN/g sur le sludge) et le lien de la vidéo NN/g. | Involontaire |

**Comment je la préviens.** J'applique les leviers vus au cours :

{{< cartes >}}
{{< carte titre="Aller à l'essentiel" >}}
Pas de fonctionnalités inutiles : la sur-qualité est aussi une dette.
{{< /carte >}}
{{< carte titre="Mesurer" >}}
Le build doit passer sans erreur ni avertissement avant chaque publication.
{{< /carte >}}
{{< carte titre="Revue" >}}
Je relis chaque changement avant de le pousser.
{{< /carte >}}
{{< carte titre="Automatiser" >}}
La GitHub Action construit et publie le site de la même façon à chaque fois.
{{< /carte >}}
{{< carte titre="Documenter" >}}
Cette page et le fichier `CLAUDE.md` décrivent les choix et leurs raisons.
{{< /carte >}}
{{< /cartes >}}
