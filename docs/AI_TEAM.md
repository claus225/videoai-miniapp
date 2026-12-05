# KREA SOCIAL AI — Équipe multi-IA

Ce document organise les contributions d'assistants IA externes au projet KREA SOCIAL AI.

## Périmètre non négociable
- Dépôt : `claus225/videoai-miniapp`
- Branche de travail : `feat/krea-social-mvp`
- Projet actif : KREA SOCIAL AI uniquement.
- Ne jamais modifier `main`, fusionner la PR, ni toucher à OneClip IA ou à un autre dépôt.
- Ne jamais réutiliser ou modifier un projet Supabase existant sans autorisation explicite.
- Ne jamais demander, afficher, committer ou transmettre des mots de passe, clés API, jetons OAuth, secrets Supabase ou fichiers `.env`.
- Ne jamais prétendre qu'une publication sociale fonctionne sans test réel et autorisation officielle de la plateforme.

## Rôles

### Claude — Architecte et développeur principal
1. Lire le dépôt et ce document avant toute modification.
2. Auditer l'architecture React + Vite actuelle.
3. Proposer une architecture SaaS multi-organisations adaptée au MVP.
4. Implémenter uniquement des changements isolés sur la branche de travail.
5. Ajouter ou adapter des tests pour chaque comportement métier.
6. Rendre compte des fichiers modifiés, commits, tests réellement exécutés et limites restantes.

### Gemini — Recherche, vérification et revue indépendante
1. Vérifier les API officielles Meta, TikTok et YouTube à partir de leurs documentations.
2. Identifier les restrictions réelles d'OAuth, publication, médias, statistiques et commentaires.
3. Comparer les solutions open source et relever les licences et coûts.
4. Auditer les changements proposés par Claude : sécurité, erreurs, dette technique, tests manquants.
5. Ne pas réécrire les mêmes fichiers en parallèle ; produire d'abord une revue et des propositions précises.

### GPT — Coordination et intégration
1. Définir les tâches prioritaires et arbitrer les divergences.
2. Vérifier les propositions et les changements avant intégration.
3. Maintenir les limites de sécurité et de périmètre.
4. Ne déclarer une fonctionnalité terminée qu'après vérification observable.

## Règles de collaboration
- Claude peut proposer et réaliser des changements sur sa branche dédiée.
- Gemini commence par une revue indépendante ; ses modifications doivent être dans une branche séparée ou sous forme de patch clairement isolé.
- Ne pas laisser deux agents modifier simultanément le même fichier.
- Toute contribution doit inclure : objectif, fichiers touchés, justification, tests lancés, résultats, risques et rollback.
- Les affirmations sur les API doivent citer la documentation officielle et préciser les permissions/approbations nécessaires.
- Les secrets restent dans un gestionnaire de secrets côté serveur ; aucun secret n'est nécessaire pour les tâches de prototype.

## Priorités techniques
1. Vérifier les tests existants et le build.
2. Définir le modèle multi-tenant et les règles d'accès.
3. Préparer une couche de persistance serveur sans brancher de projet Supabase existant.
4. Définir les adaptateurs des plateformes derrière des interfaces testables.
5. N'activer OAuth et publication réelle qu'après validation des exigences officielles et configuration sécurisée.

## Format obligatoire du rapport de chaque agent
- Résumé
- Décisions et raisons
- Fichiers modifiés ou recommandations
- Tests exécutés (commande et résultat exact)
- Sources officielles consultées
- Risques / points non vérifiés
- Prochaine tâche recommandée
