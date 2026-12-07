# Architecture · Du dossier à l’action

Le choix de conception est de faire circuler des références métier stables entre des assistants personnels. Une conversation aide à travailler. Le dossier permet à un autre collaborateur autorisé de reprendre ce qui a été établi.

| Couche | Responsabilité | Exemple |
| --- | --- | --- |
| Sources de travail | Conserver l’objet et son état dans l’outil d’origine. | La boîte de messagerie établit quel message a été envoyé. L’espace de fichiers conserve les versions. |
| Mémoire métier | Conserver les faits retenus, leur origine, les décisions et les liens entre client, mission, tâche et livrable. | Notion sert de mémoire de travail du pilote. Un dossier peut référencer la version précise d’une pièce conservée ailleurs. |
| Assistant personnel et méthodes | Relire le contexte accessible, préparer une sortie et expliquer le prochain geste. | Proposer un ordre de travail ou rédiger un brouillon en appliquant la méthode du métier. |
| Serveur d’outils | Pour les appels reçus, vérifier l’identité et le périmètre, appliquer les règles et produire un résultat relisible. Les connecteurs natifs gardent les droits du compte. | Un même appel rejoué doit retrouver le travail déjà préparé. Une pièce hors droits laisse la tâche en attente. |
| Responsable humain | Juger la sortie métier et prendre la décision qui engage. | Le commercial envoie le message. Le responsable de projet valide la version à remettre. |

## Décisions de conception

- **Séparer consultation, proposition et effet.** La lecture retrouve des pièces et des faits. La préparation produit un brouillon ou une proposition. Un envoi ou une publication demande son autorité et une preuve propre.
- **Faire reposer les règles stables sur le code.** Le périmètre, le compteur, les références et la déduplication relèvent des contrôles déterministes. L’agent intervient pour la recherche, la synthèse, la formulation et les arbitrages qu’il aide à préparer.
- **Rendre l’incertitude visible.** Une pièce est reliée à sa source et à sa version. Un accès absent, une lecture partielle ou une version inconnue laissent une indication utilisable pour la reprise.
- **Déployer par parcours.** Le pilote en production part de la prospection et de la reprise du travail. Le modèle relie ensuite les dossiers, les livrables et les accès que le client choisit de donner.

## Cas réel · Reprendre le suivi après un échec d’envoi

Après un échec d’envoi, le pilote a relié l’événement de messagerie à la piste et mis à jour son suivi. En reprenant le dossier, le commercial pouvait voir la cause et vérifier l’adresse avant de préparer un autre contact. Le traitement a conservé le stade de la piste.

[Retour à la présentation](../README.md) · [Exemple fictif](exemple-de-reprise.md)
