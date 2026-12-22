---
title: "La recherche UX au rythme du développement assisté par l'IA"
date: 2026-12-15
draft: false
weight: 5
description: "Pour NN/g, l'IA a rendu la livraison de logiciel si peu coûteuse que les équipes publient d'abord et apprennent ensuite. La recherche doit donc entrer dans la boucle de développement."
summary: "Pour NN/g, l'IA a rendu la livraison de logiciel si peu coûteuse que les équipes publient d'abord et apprennent ensuite. La recherche doit donc entrer dans la boucle de développement."
categories: ["Intégration IA"]
tags: ["opinion", "texte", "ponctuel", "entreprise", "instrumentation"]
source:
  titre: "Research-In-The-Loop: How UXR Adapts to Development at AI Speed"
  auteur: "Tony Alicea"
  emetteur: "Nielsen Norman Group"
  url: "https://www.nngroup.com/articles/research-in-the-loop/"
  format: "texte"
signal_phare: true
---

## Source

[*Research-In-The-Loop: How UXR Adapts to Development at AI Speed*](https://www.nngroup.com/articles/research-in-the-loop/), Tony Alicea. Nielsen Norman Group, 13 novembre 2026, article.

**Pourquoi cette source ?** C'est mon signal phare : NN/g est l'entreprise de référence de l'UX depuis des décennies, et sa recherche s'appuie sur des études et une méthodologie publiées. Quand NN/g affirme que la recherche utilisateur doit changer de rythme à cause de l'IA, ce n'est pas une intuition isolée mais une prise de position qui va influencer les pratiques. L'article touche exactement le croisement de mon domaine : recherche utilisateur et intégration de l'IA. Je sais aussi que la source n'est pas neutre : NN/g vend des formations et du conseil en UX, elle a donc un intérêt commercial à défendre la place de la recherche utilisateur. Je lis l'article en gardant ce biais en tête.

## Résumé

Pour NN/g, l'IA a rendu la livraison de logiciel si peu coûteuse que les équipes publient d'abord et apprennent ensuite. Or une mise en ligne montre ce que font les utilisateurs, mais rarement pourquoi ils le font. L'auteur propose donc la *research-in-the-loop*, une recherche intégrée à la boucle de développement. Avant le développement, la recherche définit ce que chaque version doit mesurer. Pendant le développement, des agents de code construisent cette instrumentation avec la fonctionnalité. Après la publication, les chercheur·es évaluent les résultats et alimentent les prochaines exigences. Concrètement, la spécification gagne une section « recherche » : résultats attendus, signes de succès et de problème, données à suivre, moments où parler aux gens. L'article précise que l'instrumentation ne remplace pas la recherche qualitative, en particulier pour découvrir des besoins imprévus.

## Ce que j'en ai appris

**La spec devient un outil de recherche.** C'est l'idée qui m'a le plus marqué. Jusqu'ici, je voyais la recherche utilisateur comme une phase *avant* la conception : on comprend, puis on conçoit. NN/g propose que les exigences liées aux utilisateurs vivent dans la même spécification que les exigences produit. La recherche ne s'arrête plus à la livraison d'un rapport. Elle se traduit en ce qu'on va mesurer.

**Publier d'abord, c'est aussi récolter des données réelles.** Une version déployée montre comment les gens utilisent vraiment le produit, ce qu'un prototype ne montre jamais complètement. Ce signal m'a fait comprendre l'importance de tester une version déployée et d'itérer dessus au fur et à mesure. Mais coder ne coûte presque plus rien, alors qu'une mauvaise version touche quand même des utilisateurs réels. Ce point rejoint le signal de [Thorsten Jonas](../signal-hidden-costs-ai-ux-research/) : la vitesse a des coûts cachés, et c'est à la recherche de les rendre visibles.

**Un lien direct avec la recherche continue.** [Juhee Dubey](../signal-six-key-reasons-user-research/) défend une recherche qui accompagne tout le cycle de vie d'un produit IA, et pas seulement son lancement. NN/g donne la méthode concrète pour y arriver : la boucle et la section recherche dans la spec.

## Comment utiliser et mobiliser ce signal dans le futur

- **Lors de mon prochain projet, dès l'implémentation.** J'ajouterai une spec « recherche » à côté de la spec produit, pour déterminer ce qu'on attend, comment on saura que ça marche ou que ça pose problème, ce qu'on mesure et quand on retourne voir les utilisateurs.
- **En phase de test et d'adaptation.** Après une mise en ligne, je planifie des entretiens ciblés là où les données montrent un comportement inattendu, pour comprendre le « pourquoi ».
- **Quand je travaille avec des agents de code.** Je demande à l'agent de construire l'instrumentation en même temps que la fonctionnalité, à partir de la section recherche. Cette instrumentation peut être un quiz, une demande de feedback ou un test intégré au produit.
