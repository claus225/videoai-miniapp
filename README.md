# KREA SOCIAL AI

KREA SOCIAL AI est le module SaaS de gestion des réseaux sociaux de KREA STUDIO.

## Réseaux ciblés
- Instagram
- Facebook
- TikTok
- YouTube

## État du prototype
- Tableau de bord React + Vite existant.
- Brouillons et planifications de démonstration conservés dans le stockage local du navigateur.
- Module métier de validation des publications ajouté dans `src/lib/post-validation.js`.
- Tests automatisés du module métier avec le runner natif Node.js.
- Les publications ne sont pas encore envoyées aux plateformes.
- Aucun compte social n'est encore connecté.
- Le module de validation est raccordé au formulaire React : les brouillons et planifications passent par la validation métier avant enregistrement.
- Les tests automatisés sont écrits, mais leur exécution CI et le build restent à confirmer.
- Le stockage est encore local au navigateur ; il ne constitue pas une base SaaS multi-clients.

## Sécurité et limites
Ne stockez jamais de mots de passe, de jetons OAuth ou de clés API dans le navigateur, dans `localStorage`, ni dans le dépôt Git. Les connexions sociales devront utiliser OAuth officiel et conserver les secrets côté serveur. Chaque client devra être isolé des autres. Les autorisations de publication, statistiques et commentaires dépendent des API et des validations de chaque plateforme.

Aucune base Supabase existante ne doit être réutilisée sans autorisation explicite. Le backend de production devra utiliser un projet dédié à KREA.

## Développement local
```bash
npm install
npm run dev
```

## Vérifications
```bash
npm test
npm run build
```

## Statut
Ce dépôt contient un prototype en cours de développement. Le mode aperçu n'est pas un service de publication automatique.
