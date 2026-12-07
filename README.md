# Vertigo · Étude de cas d’un pilote en production

J’ai conçu Vertigo et piloté sa mise en production pour une agence web. Ses assistants aident l’équipe à reprendre un dossier, retrouver ses sources et préparer le prochain geste dans le périmètre de chacun.

## [↗ Explorer le Floorplan interactif](https://soynido.github.io/vertigo-case-study/floorplan/#tour=0)

Cliquez sur une brique pour ouvrir sa fiche et suivre ses liens. La carte relie les assistants, le serveur d’outils, la mémoire partagée et le parcours de l’agence.

| [Vue d’ensemble](https://soynido.github.io/vertigo-case-study/floorplan/#tour=0) | [À l’intérieur d’une brique](https://soynido.github.io/vertigo-case-study/floorplan/#v=n%3Aruntime&s=n%3Aruntime.server) |
| --- | --- |
| [![Carte générale de Vertigo et liens entre les grands blocs](assets/floorplan-vue-ensemble.png)](https://soynido.github.io/vertigo-case-study/floorplan/#tour=0) | [![Fiche du serveur d’outils dans le sous-système Dot et infrastructure](assets/floorplan-detail-infra.png)](https://soynido.github.io/vertigo-case-study/floorplan/#v=n%3Aruntime&s=n%3Aruntime.server) |

[Ouvrir les conversations Dot](https://soynido.github.io/vertigo-case-study/dot/)

En agence, un dossier change de mains plusieurs fois. La personne qui le reprend doit savoir ce qui a été promis, sur quelle base, dans quelle version et avec qui. J’ai cadré ce besoin, conçu les parcours et les contrats, piloté l’implémentation assistée par IA et organisé les essais avec l’équipe. Le pilote a commencé par la prospection et la reprise de travail entre deux conversations.

## Du premier contact au livrable

Le parcours conçu repose sur trois relais.

1. **Vente.** L’assistant rassemble les éléments utiles d’une piste, prépare le contact et explique la priorité du jour. Le commercial relit le message et déclenche l’envoi. Quand un rendez-vous a lieu, les éléments utiles suivent le dossier.
2. **Gestion de projet.** À partir de ces éléments, le responsable peut reprendre l’échange, vérifier ce qui est établi, demander la pièce qui manque et préparer la proposition. Une décision retenue garde la version qui l’a motivée et la personne qui l’a prise.
3. **Production.** Un lot accepté devient du travail attribué. Chaque responsable retrouve le résultat attendu, les accès utiles et la version à remettre. La personne habilitée contrôle la pièce avant sa transmission.

Le pilote a servi à retrouver du contexte sous plusieurs profils et à rapprocher des événements métier. Par exemple, après un échec d’envoi, l’événement de messagerie et l’état de suivi restent reliés. La personne qui reprend voit pourquoi la piste demande son attention et peut décider de la suite.

## Une mémoire commune, des assistants personnels

Les outils d’origine restent la référence pour leurs objets, comme le mail envoyé, l’événement ou le fichier. La mémoire partagée conserve les faits utiles, les décisions et les références retenues. L’assistant applique la méthode du métier et propose la suite. Les contrôles déterministes vérifient les opérations reçues, les droits et la reprise. La personne habilitée garde la décision métier.

La conception prévoit aussi un espace de connexion ciblé. Le client pourrait y autoriser une source utile à son dossier, pour une décision précise et avec un accès révocable.

[Architecture et cas réel de reprise](docs/architecture.md) · [Exemple fictif d’un dossier qui change de mains](docs/exemple-de-reprise.md) 
