# Ajouter ou modifier une formation

Toutes les formations se trouvent dans le dossier `data/` :

| Fichier | Catégorie |
|---|---|
| `data/general.js` | Informatique générale |
| `data/bureautique.js` | Bureautique |
| `data/programmation.js` | Programmation |
| `data/internet.js` | Internet et numérique |

Le site lit ces fichiers automatiquement. Aucun autre fichier n'est à modifier.

## Modèle d'une formation

```js
{
  id: "mon-cours",                 // unique, sans espace ni accent
  category: "bureautique",         // general | bureautique | programmation | internet
  icon: "📝",
  title: "Titre de la formation",
  level: "Débutant",               // Débutant | Intermédiaire | Avancé
  access: "free",                  // "free" ou "premium" (voir plus bas)
  status: "ready",                 // "ready" = leçons prêtes ; "soon" = en préparation
  popular: false,                  // true = affichée sur l'accueil
  description: "Une phrase qui décrit la formation.",
  objectives: ["Objectif 1", "Objectif 2"],
  chapters: [{
    title: "Chapitre 1 : ...",
    lessons: [{
      id: "mon-cours-1",           // unique dans tout le site
      title: "Titre de la leçon",
      duration: "15 min",
      video: "",                   // facultatif : identifiant YouTube (ex. "dQw4w9WgXcQ")
      content: `<h2>Titre</h2><p>Explication...</p>`,
      example: `<p>Un exemple concret.</p>`,
      exercise: { text: "Consigne de l'exercice", solution: "Correction" },
      quiz: [
        { q: "Question ?", o: ["Choix A", "Choix B", "Choix C"], a: 1, e: "Explication de la correction." }
      ]
    }]
  }]
}
```

- `a` est le **numéro de la bonne réponse**, en commençant à **0** (0 = premier choix).
- Entre deux formations, mettez une **virgule**.
- Dans `content`, écrivez `&lt;` pour afficher le signe `<` dans du code, et `&gt;` pour `>`.
- N'écrivez pas `${` dans un texte entre accents graves (`` ` ``).

## Ajouter une vidéo

Mettez l'identifiant de la vidéo YouTube dans `video`. Elle s'affiche en haut de la leçon (mode sans cookies). Pour héberger vos propres vidéos gratuitement, utilisez YouTube puis intégrez-les ainsi.

## Supports téléchargeables

Chaque leçon et chaque formation propose automatiquement un bouton « Télécharger » (fichier HTML imprimable en PDF). Pour ajouter un PDF fait par vous, placez-le dans `assets/` et ajoutez un lien dans `content` : `<a href="assets/mon-support.pdf" download>Télécharger le PDF</a>`.

## Rendre une formation Premium (plus tard)

1. Mettez `access: "premium"` sur la formation.
2. Tant que `premiumEnabled` vaut `false` dans `js/config.js`, **elle reste accessible à tous** (lancement 100 % gratuit).
3. Le blocage réel ne doit être activé que lorsqu'un vrai système de comptes et de paiement existe (voir `ARCHITECTURE.md`).
4. Les formations `access: "free"` ne sont **jamais bloquées**.
