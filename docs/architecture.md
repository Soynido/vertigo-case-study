# Architecture · Faire suivre la preuve avec le travail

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
- **Vérifier séparément le service et la cible.** L’infrastructure du pilote est déployée en production. Les lectures de contexte autorisées ont été observées sur ce périmètre. La reprise et le compteur commun ont été éprouvés localement sur données fictives. Les relais entre métiers et l’accès client ciblé décrivent le périmètre conçu.

## Cas réel · Reprendre le suivi après un échec d’envoi

Le 30 novembre, le pilote a rapproché d’une source de messagerie un événement d’échec d’envoi. Il a relié le reçu à la source, mis à jour l’état de suivi, puis relu les deux écritures. **Deux sur deux ont été vérifiées.** Le traitement a produit zéro nouvel envoi et conservé le stade global. L’échec de transport était identifié et la validité de l’adresse restait inconnue.

[Retour à la présentation](../README.md) · [Exemple fictif](exemple-de-reprise.md)
