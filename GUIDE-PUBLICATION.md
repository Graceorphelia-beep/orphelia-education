# Publier ORPHELIA EDUCATION gratuitement sur GitHub Pages

Guide pas à pas pour débutante. Compter 20 à 30 minutes. **Aucune carte bancaire, aucun nom de domaine à acheter.**

Votre site sera accessible à une adresse de ce type :
`https://VOTRE-NOM-UTILISATEUR.github.io/orphelia-education/`

---

## Étape 1 : Créer un compte GitHub

1. Allez sur **github.com** (tapez l'adresse vous-même dans le navigateur).
2. Cliquez sur **Sign up** (S'inscrire).
3. Saisissez votre e-mail, un mot de passe solide, puis un **nom d'utilisateur**.
   Ce nom apparaîtra dans l'adresse du site. Choisissez-le simple et sérieux, par exemple `orphelia-education`.
4. Résolvez la vérification, puis validez le code reçu par e-mail.
5. Choisissez le plan **Free** (gratuit). Ne choisissez jamais un plan payant.

## Étape 2 : Créer un dépôt

Un « dépôt » (repository) est un dossier en ligne qui contient vos fichiers.

1. Une fois connectée, cliquez sur le **+** en haut à droite, puis **New repository**.
2. **Repository name** : `orphelia-education`
3. Cochez **Public** (obligatoire pour GitHub Pages gratuit).
4. Cochez **Add a README file** (cela évite un dépôt vide).
5. Cliquez sur **Create repository**.

## Étape 3 : Ajouter les fichiers du site

1. Décompressez le fichier `orphelia-education.zip` sur votre ordinateur.
2. Dans votre dépôt, cliquez sur **Add file → Upload files**.
3. Ouvrez le dossier décompressé, sélectionnez **tout son contenu** (le fichier `index.html`, les dossiers `css`, `js`, `data`, `assets`, `docs`, etc.) et **glissez-le** dans la page GitHub.
   - Important : `index.html` doit se trouver **à la racine** du dépôt, pas dans un sous-dossier.
4. Attendez la fin du chargement, puis cliquez sur **Commit changes** (bouton vert en bas).

> Si le glisser-déposer des dossiers ne fonctionne pas avec votre navigateur, utilisez Chrome ou Edge sur ordinateur.
> Le fichier `.nojekyll` est facultatif : s'il est caché et ne se téléverse pas, le site fonctionnera quand même.

## Étape 4 : Activer GitHub Pages

1. Dans votre dépôt, cliquez sur **Settings** (Paramètres).
2. Dans le menu de gauche, cliquez sur **Pages**.
3. Sous **Build and deployment → Source**, choisissez **Deploy from a branch**.
4. Sous **Branch**, choisissez **main** et le dossier **/ (root)**, puis cliquez sur **Save**.

## Étape 5 : Obtenir votre adresse Internet gratuite

1. Patientez 1 à 3 minutes, puis actualisez la page **Settings → Pages**.
2. Un message apparaît : **Your site is live at …** avec votre adresse.
3. Cliquez sur **Visit site**. Votre site est en ligne.
4. Partagez ce lien sur WhatsApp, Facebook, etc.

### Finition recommandée (référencement)

Remplacez `VOTRE-NOM-UTILISATEUR` par votre vrai nom d'utilisateur GitHub dans ces fichiers :
`robots.txt`, `sitemap.xml`, et la ligne `<link rel="canonical" ...>` de chaque page HTML.
Pour modifier un fichier : ouvrez-le dans GitHub, cliquez sur le crayon ✏️, modifiez, puis **Commit changes**.

### À personnaliser tout de suite

Ouvrez `js/config.js` et remplacez :
- `contactEmail` par votre vraie adresse e-mail ;
- les liens `social` (Facebook, Instagram, etc.). Laissez `""` pour masquer un réseau.

## Étape 6 : Modifier et mettre à jour le site

**Méthode simple (depuis le navigateur) :**
1. Dans le dépôt, ouvrez le fichier à modifier.
2. Cliquez sur le crayon ✏️ (Edit this file).
3. Faites votre modification.
4. Cliquez sur **Commit changes → Commit changes**.
5. Attendez 1 à 2 minutes : le site se met à jour tout seul. Si rien ne change, actualisez avec `Ctrl + F5`.

**Pour remplacer plusieurs fichiers :** **Add file → Upload files**, glissez les nouveaux fichiers (ils remplacent les anciens du même nom).

## Étape 7 : Ajouter de nouvelles formations

Lisez `docs/AJOUTER-UNE-FORMATION.md`. En résumé :
1. Ouvrez un fichier de `data/` (par exemple `data/bureautique.js`).
2. Copiez une formation existante, collez-la à la suite (sans oublier la virgule entre deux formations) et changez le contenu.
3. Enregistrez (Commit). La formation apparaît automatiquement sur le site, dans la recherche et dans les catégories.

**Conseil :** testez toujours vos modifications sur votre ordinateur avant de les publier : double-cliquez sur `index.html`. Si une page est blanche, une virgule ou une guillemet manque dans le fichier modifié.

---

## Alternative gratuite : Netlify

1. Allez sur **app.netlify.com/drop**.
2. Créez un compte gratuit avec votre e-mail (aucune carte bancaire demandée pour le plan gratuit).
3. Glissez le dossier du site (celui qui contient `index.html`) dans la zone indiquée.
4. Netlify vous donne une adresse en `.netlify.app`, que vous pouvez renommer gratuitement dans **Site configuration → Change site name**.

## Rappels importants

- Ne communiquez jamais votre mot de passe GitHub ou Netlify.
- Activez la double authentification sur votre compte GitHub (Settings → Password and authentication).
- Gardez une copie du dossier du site sur votre ordinateur ou une clé USB (sauvegarde).
- Aucun paiement n'est nécessaire. Si un écran vous en demande un, vous êtes sur la mauvaise page : fermez-la.
