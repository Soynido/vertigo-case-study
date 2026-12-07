const scenarios = [
  ['daily-go', 'Faire le point', 'Pilotage', [
    ['On reprend le Daily Go. Qu’est-ce qui mérite mon attention ce matin ?', 'Je commencerais par deux choses.', [
      ['À décider · Maison des Rives','La responsable de projet attend le choix de la présentation à partager. Les deux versions sont dans le dossier.'],
      ['À traiter · Prospection','Un envoi a échoué. Vérifie l’adresse avant de préparer une nouvelle prise de contact.']
    ], ['Suivi des dossiers','Dernière activité commerciale']],
    ['Focus Maison des Rives. Rappelle-moi la différence entre les deux versions.', 'La première présente deux pistes. La seconde recommande celle qui réduit les étapes de réservation et précise comment en mesurer l’effet. Je te propose de relire la seconde. La décision sur la version à partager te revient.', [], ['Présentations · 2 versions']]
  ]],
  ['reprendre','Reprendre un dossier','Gestion de projet',[
    ['Je reprends Maison des Rives. Qu’est-ce qu’on sait depuis le rendez-vous ?', 'J’ai retrouvé la note et la dernière réponse du client. L’objectif est de faciliter la réservation. Le client a confirmé le prochain échange. Le choix du périmètre reste ouvert.', [], ['Note de rendez-vous','Dernier échange']],
    ['Prépare les deux questions à poser.', '1. À quel moment les visiteurs abandonnent-ils la réservation ?\n2. Quelles données pouvons-nous utiliser pour le vérifier ?\n\nLes réponses permettront de choisir entre un changement du parcours et un travail d’acquisition.', [], ['Dossier client · Maison des Rives']]
  ]],
  ['prospection','Préparer un contact','Commercial',[
    ['Regarde le site de Maison des Rives et prépare un premier message à relire.', 'Sur la page Séjours de l’exemple, le bouton pour réserver apparaît après la présentation des chambres. On peut en parler comme d’une observation sur mobile. Pour conclure à un effet sur les réservations, il faudrait leurs données.', [], ['Page Séjours','Méthode de prospection']],
    ['Montre-moi le brouillon.', '« Bonjour, en parcourant votre page Séjours sur mobile, j’ai trouvé les chambres avant de voir comment réserver. Est-ce un point que vous cherchez à simplifier ? Je peux vous montrer deux pistes d’amélioration. »', [['Prêt à relire','Tu choisis si et quand envoyer le message.']]]
  ]],
  ['production','Faire avancer un livrable','Production',[
    ['Sur Maison des Rives, retrouve le dernier deck et prépare la relecture.', 'J’ai retrouvé le dossier de référence et le deck le plus récent dans l’espace de travail. La présentation couvre la découverte, la demande et la réservation. Elle est prête pour une relecture interne.', [], ['Dossier de référence','Présentation · v3']],
    ['Qu’est-ce qu’on doit valider avant de partager ?', 'J’ai préparé les points à vérifier.', [
      ['Diagnostic','Chaque recommandation renvoie à une observation du parcours.'],
      ['Remise','La responsable valide la version à partager. Si plusieurs missions correspondent, elle confirme à laquelle rattacher le deck.']
    ]]
  ]],
  ['reprise-incident','Reprendre après un incident','Suivi commercial',[
    ['Ce message est revenu en erreur. Où en est la piste ?', 'Le suivi indique un échec de transport. L’événement d’origine est relié au journal, et le suivi a été relu. Il n’y a eu ni nouvel envoi ni changement d’étape.', [], ['Événement de messagerie','Suivi de la piste']],
    ['Est-ce que ça veut dire que l’adresse est mauvaise ?', 'La cause de transport est connue. La validité de l’adresse reste à vérifier. Je te propose de la confirmer avant de préparer un autre message.']
  ]]
];
