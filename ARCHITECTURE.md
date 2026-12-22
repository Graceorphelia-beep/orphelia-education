# Architecture d'ORPHELIA EDUCATION

## Principe

Site **statique** (HTML + CSS + JavaScript), sans serveur, sans base de données, sans dépendance externe. Il se publie gratuitement sur GitHub Pages ou Netlify et fonctionne aussi en double-cliquant sur `index.html`.

```
orphelia-education/
├── index.html            Accueil
├── a-propos.html         À propos
├── formations.html       Catalogue + recherche + catégories
├── cours.html            Espace d'apprentissage (?id=nom-du-cours)
├── premium.html          Espace Premium (visuel, désactivé)
├── contact.html          Contact
├── faq.html              FAQ
├── 404.html              Page introuvable
├── css/style.css         Design (vert, blanc, noir, touches dorées)
├── js/
│   ├── config.js         Réglages : e-mail, réseaux, interrupteurs freemium
│   ├── storage.js        Progression (localStorage) + contrôle d'accès
│   ├── layout.js         En-tête, pied de page, cartes de cours
│   ├── pages.js          Accueil, catalogue, premium, contact
│   └── learn.js          Leçons, quiz, téléchargement
├── data/                 CONTENU : une formation = un objet JavaScript
│   ├── general.js · bureautique.js · programmation.js · internet.js
│   └── premium.js        Feuille de route Premium (projets « à venir »)
├── assets/favicon.svg
├── docs/                 Guides
├── robots.txt · sitemap.xml · .nojekyll
```

Le contenu est **séparé** de la présentation : ajouter une formation ne demande de modifier qu'un fichier de `data/`.

## Modèle freemium

- Chaque formation a `access: "free"` ou `"premium"`.
- `js/config.js` contient `premiumEnabled: false`.
- `OrpheliaAccess.canOpen(course)` (dans `storage.js`) décide de l'accès :
  - `free` → toujours ouvert ;
  - `premium` + `premiumEnabled=false` → ouvert (lancement 100 % gratuit) ;
  - `premium` + `premiumEnabled=true` → à brancher sur un vrai contrôle d'abonnement.
- Aucun paiement, aucune donnée bancaire dans cette version.

## Chemin d'évolution (sans rendre la V1 payante)

| Besoin | Piste gratuite au départ | Où intervenir |
|---|---|---|
| Comptes apprenants | Service d'authentification avec offre gratuite (ex. Supabase, Firebase) | Remplacer `adapter` dans `storage.js` ; activer `features.accounts` |
| Progression synchronisée | Même service | `adapter.load / save` |
| Tableau de bord administrateur | Page `admin.html` protégée par le même service | Nouvelle page + `features.adminDashboard` |
| Cours vidéo | Vidéos YouTube intégrées (champ `video`) | Déjà prévu dans `learn.js` |
| Certificats de participation | Génération d'un PDF côté navigateur, mention « non diplômant » | `features.certificates` |
| Paiements Premium | Prestataire de paiement externe, **uniquement** quand l'académie est prête | `canOpen()` + `premiumEnabled`; vérifier les frais et obligations légales avant |
| Partenariats | Pages dédiées + formulaire | Nouvelles pages HTML |

Rappel : ces services ont des offres gratuites limitées et des conditions qui évoluent ; vérifiez-les au moment de les intégrer.

## Vie privée

Aucune donnée personnelle collectée. La progression est stockée dans le navigateur (`localStorage`, clé `orphelia-education:v1`) : nom des leçons terminées et scores. Le formulaire de contact ouvre la messagerie de l'utilisateur (`mailto:`).

## Sécurité

- Pas de serveur ni de base de données : surface d'attaque minimale.
- Les textes de quiz et de l'interface sont échappés avant affichage.
- Le contenu des leçons (`data/`) est du HTML écrit par l'administrateur : ne collez jamais de contenu provenant d'une source non fiable.
- Vidéos intégrées via `youtube-nocookie.com`.
