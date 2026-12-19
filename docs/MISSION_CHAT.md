# Messagerie de mission

Le fil est partagé par les deux applications, Gérard Standard et Novo Tralux,
avec leurs bases séparées. Déployer la migration Prisma Core
`20261219150000_add_mission_chat` sur **chaque** base concernée avant
d'activer le code. Vérifier séparément la cible de migration de chaque
application. Aucun test de recette ne doit utiliser une base de production.

Le dispatch ouvre le détail de la mission. Sur son mobile, le chauffeur
retrouve le fil dans la mission principale et dans le détail des missions
à venir. Un message accepte du texte et/ou une photo JPEG, PNG ou WebP,
jusqu'à 3 Mio. Le lien ouvre les octets d'origine : un QR n'est ni
redimensionné ni recompressé. Préférer une capture d'écran PNG pour un QR
si le téléphone produit par défaut un fichier HEIC. Les 100 derniers
messages sont affichés ; le fil est actualisé toutes les 12 s lorsqu'il
est visible. Il n'y a pas de notification push dans cette version.
Les photos sont conservées dans la base, sans URL publique.

## Recette sur données synthétiques

1. Un dispatcher envoie un message et un QR fictif (PNG) dans une mission
   affectée à un chauffeur test. Vérifier sa réception et l'ouverture du QR
   en pleine définition sur mobile, puis répondre depuis le compte test.
2. Vérifier que le dispatcher voit la réponse, que le collègue non affecté
   et un compte de l'autre organisation ne voient ni fil ni photo, et que
   l'accès du premier chauffeur disparaît après réaffectation. Le nouveau
   chauffeur a le contexte de la mission.
3. Vérifier qu'un fichier non accepté ou de plus de 3 Mio est rejeté. Vérifier
   séparément l'accès du dispatcher à la facturation : la messagerie ne
   touche ni aux tarifs ni à WhatsApp ni au bouton de signalement.
