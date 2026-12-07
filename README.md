# Vertigo · Étude de cas d’un pilote en production

**Le pilote de Vertigo a été déployé en production pour une agence web.** Son infrastructure est en service et permet aux collaborateurs de retrouver dans ChatGPT le contexte et les sources auxquels leur rôle donne accès.

Dans une agence web, un dossier change de mains plusieurs fois. La personne qui reprend doit savoir ce qui a été promis, sur quelle preuve, dans quelle version et avec qui. Vertigo donne à chacun un assistant personnel qui s’appuie sur la même mémoire métier et prépare la suite du travail dans son périmètre.

Cette étude de cas retrace mon rôle jusqu’à la mise en service du pilote. J’ai cadré le besoin, conçu les parcours et les contrats, piloté l’implémentation assistée par IA et organisé les essais avec l’équipe. Le pilote a commencé par la prospection et la reprise de travail entre deux conversations.

## Du premier contact au livrable

Le parcours conçu repose sur trois relais.

1. **Vente.** L’assistant rassemble les éléments utiles d’une piste, prépare le contact et explique la priorité du jour. Le commercial relit le message et déclenche l’envoi. Quand un rendez-vous a lieu, les éléments utiles suivent le dossier.
2. **Gestion de projet.** À partir de ces éléments, le responsable peut reprendre l’échange, vérifier ce qui est établi, demander la pièce qui manque et préparer la proposition. Une décision retenue garde la version qui l’a motivée et la personne qui l’a prise.
3. **Production.** Un lot accepté devient du travail attribué. Chaque responsable retrouve le résultat attendu, les accès utiles et la version à remettre. La personne habilitée contrôle la pièce avant sa transmission.

En production, le pilote a servi à relire du contexte autorisé sous des profils distincts et à rapprocher des événements métier. Une lecture de pilotage via un Dot personnel a également été observée. L’équipe a rapporté des reprises de travail en conversation neuve et l’évolution de méthodes dans la mémoire commune. Un essai local sur données fictives a aussi éprouvé la reprise après une réponse perdue. Deux surfaces simulées ont retrouvé le même brouillon et le compteur a avancé une seule fois.

## Une mémoire commune, des assistants personnels

[![Floorplan Vertigo. Le socle en production relie les assistants dans ChatGPT, les contrôles, les sources autorisées et la mémoire métier. La lecture depuis un Dot personnel est observée sur le pilotage. Le parcours visé relie prospection, gestion de projet et production.](assets/vertigo-floorplan.png)](assets/vertigo-floorplan.svg)

Les outils d’origine restent la référence pour leurs objets, comme le mail envoyé, l’événement ou le fichier. La mémoire partagée conserve les faits utiles, les décisions et les références retenues. L’assistant applique la méthode du métier et propose la suite. Les contrôles déterministes vérifient les opérations reçues, les droits et la reprise. La personne habilitée garde la décision métier.

La conception prévoit aussi un espace de connexion ciblé. Le client pourrait y autoriser une source utile à son dossier, pour une décision précise et avec un accès révocable.

[Architecture et cas réel de reprise](docs/architecture.md) · [Exemple fictif d’un dossier qui change de mains](docs/exemple-de-reprise.md) 
