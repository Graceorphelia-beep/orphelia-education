/* CATÉGORIE C : Programmation */
(window.COURSES = window.COURSES || []).push(

{
  id: "intro-programmation", category: "programmation", icon: "🧩", title: "Introduction à la programmation",
  level: "Débutant", access: "free", status: "ready", popular: false,
  description: "Comprendre la logique : algorithmes, variables, conditions et boucles, sans langage compliqué.",
  objectives: ["Définir un programme et un algorithme", "Utiliser des variables", "Écrire des conditions (si... alors...)", "Comprendre les boucles"],
  chapters: [{
    title: "Chapitre 1 : Penser comme un programmeur",
    lessons: [
      {
        id: "prog-1", title: "Algorithmes et variables", duration: "20 min",
        content: `
<h2>Qu'est-ce qu'un programme ?</h2>
<p>Un <strong>programme</strong> est une suite d'instructions que l'ordinateur exécute <strong>dans l'ordre</strong>. Avant de programmer, on réfléchit à une méthode : c'est l'<strong>algorithme</strong>.</p>
<p>Exemple d'algorithme (faire du thé) : 1) faire bouillir l'eau ; 2) mettre le thé dans la tasse ; 3) verser l'eau ; 4) attendre 3 minutes ; 5) retirer le sachet. Si on change l'ordre, le résultat change.</p>
<h2>Les variables</h2>
<p>Une <strong>variable</strong> est une boîte qui porte un nom et contient une valeur. On peut la lire et la modifier.</p>
<pre><code>nom = "Aïcha"
age = 17
age = age + 1      // age vaut maintenant 18</code></pre>
<h2>Les types de données</h2>
<table><tr><th>Type</th><th>Exemple</th></tr>
<tr><td>Nombre entier</td><td>25</td></tr><tr><td>Nombre décimal</td><td>3,14</td></tr>
<tr><td>Texte (chaîne)</td><td>"Bonjour"</td></tr><tr><td>Booléen (vrai ou faux)</td><td>vrai</td></tr></table>
<div class="callout"><strong>Conseil.</strong> Donnez des noms de variables explicites : <code>prixTotal</code> est mieux que <code>x</code>.</div>`,
        example: `<p>Calculer le prix d'un achat : <code>prix = 500</code>, <code>quantite = 3</code>, <code>total = prix * quantite</code> donne <code>1500</code>.</p>`,
        exercise: { text: "Écrivez un algorithme (en phrases) pour calculer la moyenne de trois notes.", solution: "1) Demander note1, note2, note3. 2) somme = note1 + note2 + note3. 3) moyenne = somme / 3. 4) Afficher moyenne." },
        quiz: [
          { q: "Un algorithme est :", o: ["Un virus", "Une suite d'étapes ordonnées pour résoudre un problème", "Un type de clavier", "Un langage de balisage"], a: 1, e: "C'est la méthode, indépendante du langage de programmation." },
          { q: "Une variable sert à :", o: ["Imprimer", "Stocker une valeur sous un nom", "Éteindre l'ordinateur", "Dessiner"], a: 1, e: "Une variable est un emplacement mémoire nommé." },
          { q: "Si age = 17 puis age = age + 1, que vaut age ?", o: ["17", "18", "1", "171"], a: 1, e: "On prend l'ancienne valeur (17) et on lui ajoute 1." },
          { q: "\"Bonjour\" est de type :", o: ["Nombre entier", "Booléen", "Texte (chaîne de caractères)", "Décimal"], a: 2, e: "Le texte entre guillemets est une chaîne de caractères." }
        ]
      },
      {
        id: "prog-2", title: "Conditions et boucles", duration: "20 min",
        content: `
<h2>Les conditions</h2>
<p>Une <strong>condition</strong> permet au programme de choisir selon une situation.</p>
<pre><code>si note &gt;= 10 alors
    afficher "Admis"
sinon
    afficher "Refusé"
fin si</code></pre>
<p>Les comparaisons : <code>==</code> égal, <code>!=</code> différent, <code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>. On combine avec <strong>ET</strong>, <strong>OU</strong>, <strong>NON</strong>.</p>
<h2>Les boucles</h2>
<p>Une <strong>boucle</strong> répète des instructions.</p>
<pre><code>pour i de 1 à 5
    afficher i
fin pour       // affiche 1 2 3 4 5

tant que mot de passe est faux
    redemander le mot de passe
fin tant que</code></pre>
<ul><li><strong>pour</strong> : quand on connaît le nombre de répétitions.</li><li><strong>tant que</strong> : quand on répète jusqu'à ce qu'une condition change.</li></ul>
<div class="callout"><strong>Danger.</strong> Une boucle « tant que » dont la condition ne devient jamais fausse tourne à l'infini : c'est une boucle infinie.</div>`,
        example: `<p>Table de multiplication de 3 : <code>pour i de 1 à 10 : afficher 3 * i</code> affiche 3, 6, 9, ... 30.</p>`,
        exercise: { text: "Écrivez l'algorithme qui affiche « Majeur » si l'âge est supérieur ou égal à 18, sinon « Mineur ».", solution: "si age >= 18 alors afficher \"Majeur\" sinon afficher \"Mineur\" fin si" },
        quiz: [
          { q: "Que fait une boucle ?", o: ["Elle arrête le programme", "Elle répète des instructions", "Elle efface les variables", "Elle ouvre Internet"], a: 1, e: "Une boucle répète un bloc d'instructions." },
          { q: "Quand utiliser « pour » ?", o: ["Quand on connaît le nombre de répétitions", "Jamais", "Seulement pour du texte", "Pour supprimer un fichier"], a: 0, e: "« Pour » convient à un nombre de répétitions connu à l'avance." },
          { q: "Que fait « si age >= 18 » avec age = 18 ?", o: ["La condition est fausse", "La condition est vraie", "Erreur", "Rien"], a: 1, e: ">= signifie supérieur ou égal : 18 >= 18 est vrai." }
        ]
      }
    ]
  }]
},

{
  id: "html", category: "programmation", icon: "🌐", title: "HTML",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Apprendre le langage des pages Web : balises, titres, liens, images, listes et formulaires.",
  objectives: ["Comprendre la structure d'une page HTML", "Utiliser les balises de texte, liens et images", "Créer des listes et tableaux", "Créer et ouvrir votre première page"],
  chapters: [{
    title: "Chapitre 1 : Votre première page Web",
    lessons: [
      {
        id: "html-1", title: "Structure d'une page HTML", duration: "20 min",
        content: `
<h2>Qu'est-ce que le HTML ?</h2>
<p><strong>HTML</strong> (HyperText Markup Language) est le langage qui décrit la <em>structure</em> d'une page Web : titres, paragraphes, images, liens. Ce n'est pas un langage de programmation : c'est un langage de <strong>balisage</strong>.</p>
<h2>Les balises</h2>
<p>Une balise s'écrit entre <code>&lt;</code> et <code>&gt;</code>. La plupart vont par paires : une balise ouvrante et une fermante (avec <code>/</code>).</p>
<pre><code>&lt;p&gt;Ceci est un paragraphe.&lt;/p&gt;</code></pre>
<h2>Le squelette d'une page</h2>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="fr"&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Ma première page&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Bonjour !&lt;/h1&gt;
    &lt;p&gt;Bienvenue sur ma page.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul>
<li><code>&lt;head&gt;</code> : informations invisibles (titre de l'onglet, encodage).</li>
<li><code>&lt;body&gt;</code> : tout ce qui s'affiche à l'écran.</li>
<li><code>lang="fr"</code> : indique que la page est en français.</li>
</ul>
<h2>Créer et ouvrir votre fichier</h2>
<ol>
<li>Ouvrez le Bloc-notes (Windows) ou un éditeur gratuit comme Visual Studio Code.</li>
<li>Copiez le code ci-dessus.</li>
<li>Enregistrez sous <code>index.html</code> (type « Tous les fichiers »).</li>
<li>Double-cliquez sur le fichier : il s'ouvre dans le navigateur.</li>
</ol>
<div class="callout"><strong>À savoir.</strong> Le HTML ne distingue pas les majuscules des minuscules pour les balises, mais l'usage est d'écrire en minuscules.</div>`,
        example: `<p>Une page minimale : un titre <code>&lt;h1&gt;</code> « Mon école » et un paragraphe <code>&lt;p&gt;</code> « Je m'appelle Marie. » dans le <code>body</code>.</p>`,
        exercise: { text: "Créez le fichier index.html avec votre nom dans un titre h1 et une phrase de présentation dans un paragraphe. Ouvrez-le dans votre navigateur.", solution: "<!DOCTYPE html><html lang=\"fr\"><head><meta charset=\"UTF-8\"><title>Moi</title></head><body><h1>Marie</h1><p>Je découvre le HTML.</p></body></html>" },
        quiz: [
          { q: "HTML décrit :", o: ["La structure d'une page Web", "Les calculs d'un tableur", "Le matériel de l'ordinateur", "Le réseau Wi-Fi"], a: 0, e: "HTML structure le contenu d'une page." },
          { q: "Où place-t-on le contenu visible de la page ?", o: ["Dans head", "Dans body", "Dans title uniquement", "Hors de html"], a: 1, e: "Tout ce qui s'affiche est dans body." },
          { q: "Comment ferme-t-on une balise paragraphe ?", o: ["<p/>", "</p>", "<end p>", "<p>"], a: 1, e: "La balise fermante porte un / : </p>." },
          { q: "Comment s'appelle le fichier d'accueil par convention ?", o: ["accueil.doc", "index.html", "page.txt", "site.png"], a: 1, e: "index.html est la page ouverte par défaut par les serveurs Web." }
        ]
      },
      {
        id: "html-2", title: "Texte, liens, images et listes", duration: "25 min",
        content: `
<h2>Titres et paragraphes</h2>
<pre><code>&lt;h1&gt;Titre principal&lt;/h1&gt;
&lt;h2&gt;Sous-titre&lt;/h2&gt;
&lt;p&gt;Un texte avec du &lt;strong&gt;gras&lt;/strong&gt; et de l'&lt;em&gt;italique&lt;/em&gt;.&lt;/p&gt;</code></pre>
<p>Il existe six niveaux de titres : <code>h1</code> à <code>h6</code>. Utilisez un seul <code>h1</code> par page.</p>
<h2>Les liens</h2>
<pre><code>&lt;a href="https://www.wikipedia.org"&gt;Aller sur Wikipédia&lt;/a&gt;
&lt;a href="contact.html"&gt;Page contact&lt;/a&gt;</code></pre>
<p>L'attribut <code>href</code> contient l'adresse de destination.</p>
<h2>Les images</h2>
<pre><code>&lt;img src="photo.jpg" alt="Description de la photo"&gt;</code></pre>
<p><code>src</code> est le chemin de l'image. <code>alt</code> est le texte alternatif : indispensable pour l'accessibilité (lecteurs d'écran) et le référencement. <code>img</code> n'a pas de balise fermante.</p>
<h2>Les listes</h2>
<pre><code>&lt;ul&gt;
  &lt;li&gt;Pommes&lt;/li&gt;
  &lt;li&gt;Bananes&lt;/li&gt;
&lt;/ul&gt;
&lt;ol&gt;
  &lt;li&gt;Étape 1&lt;/li&gt;
  &lt;li&gt;Étape 2&lt;/li&gt;
&lt;/ol&gt;</code></pre>
<p><code>ul</code> = liste à puces ; <code>ol</code> = liste numérotée ; <code>li</code> = un élément.</p>
<h2>Un tableau</h2>
<pre><code>&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Nom&lt;/th&gt;&lt;th&gt;Note&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Awa&lt;/td&gt;&lt;td&gt;15&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>
<div class="callout"><strong>Astuce.</strong> Après chaque modification, enregistrez (<code>Ctrl+S</code>) puis actualisez le navigateur (<code>F5</code>).</div>`,
        example: `<p>Une page de présentation : un <code>h1</code> avec votre nom, une photo avec <code>alt</code>, un paragraphe, une liste de trois centres d'intérêt et un lien vers votre site préféré.</p>`,
        exercise: { text: "Ajoutez à votre page : un sous-titre h2 « Mes passions », une liste à puces de trois passions et un lien vers un site de votre choix.", solution: "<h2>Mes passions</h2><ul><li>Lecture</li><li>Musique</li><li>Football</li></ul><a href=\"https://www.wikipedia.org\">Wikipédia</a>" },
        quiz: [
          { q: "Quel attribut contient l'adresse d'un lien ?", o: ["src", "alt", "href", "title"], a: 2, e: "href (hypertext reference) contient la destination du lien." },
          { q: "À quoi sert l'attribut alt d'une image ?", o: ["À donner la taille", "À fournir un texte alternatif", "À colorer l'image", "À la déplacer"], a: 1, e: "Le texte alt décrit l'image : accessibilité et référencement." },
          { q: "Quelle balise crée une liste numérotée ?", o: ["ul", "ol", "li", "dl"], a: 1, e: "ol = ordered list (liste ordonnée)." },
          { q: "Combien de h1 est-il conseillé d'utiliser par page ?", o: ["Un seul", "Dix", "Aucun", "Autant que de paragraphes"], a: 0, e: "Un seul titre principal par page." }
        ]
      },
      {
        id: "html-3", title: "Formulaires et bonnes pratiques", duration: "20 min",
        content: `
<h2>Les formulaires</h2>
<p>Un formulaire permet à l'utilisateur de saisir des informations.</p>
<pre><code>&lt;form&gt;
  &lt;label for="nom"&gt;Votre nom&lt;/label&gt;
  &lt;input type="text" id="nom" name="nom" required&gt;

  &lt;label for="mail"&gt;Votre e-mail&lt;/label&gt;
  &lt;input type="email" id="mail" name="mail"&gt;

  &lt;label for="msg"&gt;Message&lt;/label&gt;
  &lt;textarea id="msg" name="msg"&gt;&lt;/textarea&gt;

  &lt;button type="submit"&gt;Envoyer&lt;/button&gt;
&lt;/form&gt;</code></pre>
<ul>
<li><code>label</code> : l'étiquette du champ. L'attribut <code>for</code> doit correspondre à l'<code>id</code> du champ.</li>
<li><code>input</code> : champ de saisie. Types : <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>checkbox</code>...</li>
<li><code>required</code> : champ obligatoire.</li>
</ul>
<div class="callout"><strong>Sécurité.</strong> Un formulaire HTML seul n'enregistre rien : il faut un service pour recevoir les données. Ne demandez jamais d'informations sensibles inutilement.</div>
<h2>Bonnes pratiques</h2>
<ul>
<li>Indentez votre code pour qu'il soit lisible.</li>
<li>Fermez toutes vos balises.</li>
<li>Utilisez les balises <strong>sémantiques</strong> : <code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>footer</code>.</li>
<li>Vérifiez votre code avec le validateur gratuit du W3C.</li>
</ul>`,
        example: `<p>Formulaire d'inscription à une newsletter : un champ <code>email</code> avec son <code>label</code> et un bouton « S'inscrire ».</p>`,
        exercise: { text: "Créez un formulaire avec un champ prénom (obligatoire), un champ e-mail et un bouton Envoyer.", solution: "<form><label for=\"p\">Prénom</label><input id=\"p\" type=\"text\" required><label for=\"m\">E-mail</label><input id=\"m\" type=\"email\"><button type=\"submit\">Envoyer</button></form>" },
        quiz: [
          { q: "Quelle balise crée une zone de texte sur plusieurs lignes ?", o: ["input", "textarea", "label", "select"], a: 1, e: "textarea est la zone de texte multiligne." },
          { q: "Que fait l'attribut required ?", o: ["Rend le champ obligatoire", "Cache le champ", "Supprime le champ", "Colore le champ"], a: 0, e: "Le formulaire ne peut pas être envoyé tant que le champ est vide." },
          { q: "Quelle balise est sémantique ?", o: ["div", "nav", "span", "b"], a: 1, e: "nav désigne la navigation : elle a un sens précis." }
        ]
      }
    ]
  }]
},

{
  id: "css", category: "programmation", icon: "🎨", title: "CSS",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Mettre en forme une page Web : couleurs, polices, marges, mise en page et adaptation au mobile.",
  objectives: ["Lier une feuille de style CSS", "Utiliser sélecteurs, couleurs et polices", "Comprendre le modèle de boîte", "Adapter une page aux téléphones"],
  chapters: [{
    title: "Chapitre 1 : Donner du style",
    lessons: [
      {
        id: "css-1", title: "Sélecteurs, couleurs et texte", duration: "20 min",
        content: `
<h2>CSS, c'est quoi ?</h2>
<p><strong>CSS</strong> (Cascading Style Sheets) décrit l'<em>apparence</em> d'une page HTML : couleurs, polices, tailles, espacements. HTML construit, CSS décore.</p>
<h2>Lier un fichier CSS</h2>
<p>Dans le <code>head</code> de votre page HTML :</p>
<pre><code>&lt;link rel="stylesheet" href="style.css"&gt;</code></pre>
<h2>La syntaxe</h2>
<pre><code>sélecteur {
  propriété: valeur;
  propriété: valeur;
}

h1 {
  color: darkgreen;
  font-size: 32px;
  text-align: center;
}</code></pre>
<h2>Les sélecteurs principaux</h2>
<table><tr><th>Sélecteur</th><th>Cible</th></tr>
<tr><td><code>p</code></td><td>Toutes les balises p</td></tr>
<tr><td><code>.carte</code></td><td>Les éléments avec class="carte"</td></tr>
<tr><td><code>#menu</code></td><td>L'élément avec id="menu"</td></tr></table>
<h2>Couleurs et texte</h2>
<ul>
<li>Couleurs : noms (<code>green</code>), hexadécimal (<code>#0f6b46</code>), <code>rgb(15,107,70)</code>.</li>
<li><code>color</code> : couleur du texte ; <code>background-color</code> : couleur de fond.</li>
<li><code>font-family</code>, <code>font-size</code>, <code>font-weight</code>, <code>line-height</code>.</li>
</ul>
<div class="callout"><strong>Contraste.</strong> Choisissez un texte bien contrasté avec le fond (par exemple texte foncé sur fond clair) pour rester lisible par tous.</div>`,
        example: `<p>Pour une classe « important » : <code>.important { color: #b3261e; font-weight: bold; }</code> puis <code>&lt;p class="important"&gt;Attention&lt;/p&gt;</code>.</p>`,
        exercise: { text: "Créez style.css : titres h1 en vert foncé et centrés, paragraphes en gris foncé avec une taille de 18px, fond de page très clair.", solution: "body { background-color: #f7fbf9; } h1 { color: #0a3324; text-align: center; } p { color: #333; font-size: 18px; }" },
        quiz: [
          { q: "CSS sert à :", o: ["Structurer le contenu", "Mettre en forme l'apparence", "Stocker les données", "Envoyer des e-mails"], a: 1, e: "CSS gère l'apparence : couleurs, tailles, mises en page." },
          { q: "Quel sélecteur cible les éléments de classe « carte » ?", o: ["#carte", ".carte", "carte", "*carte"], a: 1, e: "Le point . cible une classe ; # cible un identifiant." },
          { q: "Quelle propriété change la couleur du texte ?", o: ["background", "color", "font", "border"], a: 1, e: "color = couleur du texte." }
        ]
      },
      {
        id: "css-2", title: "Modèle de boîte et mise en page adaptative", duration: "25 min",
        content: `
<h2>Le modèle de boîte</h2>
<p>Chaque élément HTML est une <strong>boîte</strong> composée, de l'intérieur vers l'extérieur, de : <strong>contenu</strong>, <strong>padding</strong> (marge intérieure), <strong>border</strong> (bordure) et <strong>margin</strong> (marge extérieure).</p>
<figure class="fig"><svg viewBox="0 0 400 240" role="img" aria-label="Modèle de boîte CSS"><rect x="10" y="10" width="380" height="220" fill="#fbf7ea" stroke="#c9a24a" stroke-dasharray="6"/><text x="20" y="32" font-size="14" fill="#a98532" font-weight="700">margin</text>
<rect x="50" y="50" width="300" height="140" fill="#e6f3ec" stroke="#0f6b46" stroke-width="3"/><text x="60" y="72" font-size="14" fill="#0f6b46" font-weight="700">border</text>
<rect x="80" y="82" width="240" height="80" fill="#fff" stroke="#0f6b46" stroke-dasharray="4"/><text x="90" y="102" font-size="14" fill="#0f6b46" font-weight="700">padding</text>
<rect x="140" y="112" width="120" height="36" fill="#0f6b46"/><text x="200" y="135" text-anchor="middle" font-size="14" fill="#fff" font-weight="700">contenu</text></svg>
<figcaption>Les quatre couches d'une boîte.</figcaption></figure>
<pre><code>.carte {
  padding: 20px;
  border: 2px solid #0f6b46;
  margin: 16px;
  border-radius: 12px;
}</code></pre>
<h2>Disposer les éléments avec Flexbox</h2>
<pre><code>.ligne {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}</code></pre>
<p><code>display: flex</code> aligne les enfants côte à côte ; <code>gap</code> règle l'espace ; <code>flex-wrap</code> permet de passer à la ligne sur petit écran.</p>
<h2>Adapter au téléphone</h2>
<p>1) Dans le <code>head</code> HTML :</p>
<pre><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code></pre>
<p>2) En CSS, une <strong>media query</strong> applique des règles selon la largeur de l'écran :</p>
<pre><code>@media (max-width: 600px) {
  .ligne { flex-direction: column; }
}</code></pre>
<div class="callout"><strong>Méthode.</strong> Concevez d'abord pour le téléphone, puis agrandissez pour l'ordinateur.</div>`,
        example: `<p>Trois cartes côte à côte sur ordinateur, qui s'empilent verticalement sur téléphone grâce à <code>flex-wrap: wrap</code> ou à une media query.</p>`,
        exercise: { text: "Créez une classe .carte avec un padding de 20px, une bordure verte et des coins arrondis. Placez trois cartes dans un conteneur flex.", solution: ".conteneur { display:flex; gap:16px; flex-wrap:wrap; } .carte { padding:20px; border:2px solid green; border-radius:12px; }" },
        quiz: [
          { q: "Quelle propriété crée de l'espace à l'intérieur d'une boîte ?", o: ["margin", "padding", "gap", "border"], a: 1, e: "padding = marge intérieure ; margin = marge extérieure." },
          { q: "Que fait display: flex ?", o: ["Cache l'élément", "Aligne les enfants de façon flexible", "Supprime la bordure", "Change la police"], a: 1, e: "Flexbox organise les éléments en ligne ou en colonne." },
          { q: "À quoi sert la balise meta viewport ?", o: ["À changer la couleur", "À adapter la page à la largeur des téléphones", "À sauvegarder", "À créer un lien"], a: 1, e: "Sans elle, les mobiles affichent la page en version bureau réduite." }
        ]
      }
    ]
  }]
},

{
  id: "javascript", category: "programmation", icon: "⚡", title: "JavaScript",
  level: "Intermédiaire", access: "free", status: "ready", popular: true,
  description: "Rendre vos pages interactives : variables, fonctions, événements et manipulation de la page.",
  objectives: ["Intégrer un script dans une page", "Utiliser variables, conditions et fonctions", "Réagir aux clics et saisies", "Modifier le contenu d'une page"],
  chapters: [{
    title: "Chapitre 1 : Les bases de JavaScript",
    lessons: [
      {
        id: "js-1", title: "Variables, conditions et fonctions", duration: "25 min",
        content: `
<h2>Intégrer JavaScript</h2>
<p>JavaScript (JS) ajoute de l'<strong>interactivité</strong> aux pages. Placez le script avant la fin du <code>body</code> :</p>
<pre><code>&lt;script src="script.js"&gt;&lt;/script&gt;</code></pre>
<p>Pour tester rapidement : ouvrez votre navigateur, appuyez sur <code>F12</code>, onglet <strong>Console</strong>.</p>
<h2>Variables</h2>
<pre><code>let prenom = "Awa";       // peut changer
const TVA = 0.18;         // ne change pas
let age = 20;
age = age + 1;
console.log(prenom, age); // affiche dans la console</code></pre>
<h2>Conditions</h2>
<pre><code>if (age &gt;= 18) {
  console.log("Majeur");
} else {
  console.log("Mineur");
}</code></pre>
<p>Comparaisons : <code>===</code> (égal), <code>!==</code>, <code>&lt;</code>, <code>&gt;</code>. Combinaisons : <code>&amp;&amp;</code> (et), <code>||</code> (ou), <code>!</code> (non).</p>
<h2>Fonctions</h2>
<p>Une <strong>fonction</strong> regroupe des instructions réutilisables.</p>
<pre><code>function direBonjour(nom) {
  return "Bonjour " + nom + " !";
}
console.log(direBonjour("Marie")); // Bonjour Marie !</code></pre>
<h2>Boucles et tableaux</h2>
<pre><code>const fruits = ["mangue", "banane", "orange"];
for (let i = 0; i &lt; fruits.length; i++) {
  console.log(fruits[i]);
}</code></pre>
<div class="callout"><strong>Attention.</strong> Les positions d'un tableau commencent à <strong>0</strong> : <code>fruits[0]</code> est « mangue ».</div>`,
        example: `<p>Une fonction qui calcule un prix TTC : <code>function ttc(prix) { return prix * 1.18; }</code>. Appel : <code>ttc(100)</code> renvoie <code>118</code>.</p>`,
        exercise: { text: "Écrivez une fonction estMajeur(age) qui renvoie true si l'âge est supérieur ou égal à 18, sinon false.", solution: "function estMajeur(age) { return age >= 18; }" },
        quiz: [
          { q: "Quel mot déclare une variable qui peut changer ?", o: ["const", "let", "fix", "stop"], a: 1, e: "let déclare une variable modifiable ; const une valeur fixe." },
          { q: "Quelle est la première position d'un tableau ?", o: ["0", "1", "-1", "2"], a: 0, e: "L'indexation commence à 0." },
          { q: "Que fait return dans une fonction ?", o: ["Il arrête l'ordinateur", "Il renvoie une valeur à l'appelant", "Il efface la fonction", "Il affiche une alerte"], a: 1, e: "return renvoie le résultat de la fonction." },
          { q: "Quel opérateur signifie « et » ?", o: ["||", "&&", "!!", "=="], a: 1, e: "&& est le ET logique ; || est le OU." }
        ]
      },
      {
        id: "js-2", title: "Manipuler la page et réagir aux événements", duration: "25 min",
        content: `
<h2>Le DOM</h2>
<p>Le navigateur transforme votre HTML en un arbre d'objets appelé <strong>DOM</strong>. JavaScript peut lire et modifier cet arbre.</p>
<h2>Sélectionner un élément</h2>
<pre><code>const titre = document.getElementById("titre");
const boutons = document.querySelectorAll(".bouton");</code></pre>
<h2>Modifier le contenu et le style</h2>
<pre><code>titre.textContent = "Nouveau titre";
titre.style.color = "green";
titre.classList.add("actif");</code></pre>
<h2>Les événements</h2>
<pre><code>&lt;button id="btn"&gt;Cliquez-moi&lt;/button&gt;
&lt;p id="msg"&gt;&lt;/p&gt;

&lt;script&gt;
  const btn = document.getElementById("btn");
  const msg = document.getElementById("msg");
  let compteur = 0;

  btn.addEventListener("click", function () {
    compteur = compteur + 1;
    msg.textContent = "Clics : " + compteur;
  });
&lt;/script&gt;</code></pre>
<p>Principaux événements : <code>click</code>, <code>input</code> (saisie), <code>submit</code> (formulaire), <code>keydown</code> (touche).</p>
<h2>Exemple : un mini-quiz</h2>
<pre><code>const reponse = document.getElementById("reponse");
document.getElementById("verifier").addEventListener("click", function () {
  if (reponse.value === "4") {
    msg.textContent = "Bravo !";
  } else {
    msg.textContent = "Essayez encore.";
  }
});</code></pre>
<div class="callout"><strong>Astuce.</strong> Utilisez <code>textContent</code> plutôt que <code>innerHTML</code> pour afficher du texte saisi par un utilisateur : c'est plus sûr.</div>`,
        example: `<p>Le site que vous utilisez en ce moment applique ces principes : ses quiz lisent vos réponses, comparent avec la bonne réponse et affichent la correction en modifiant la page.</p>`,
        exercise: { text: "Créez un bouton « Changer la couleur » qui rend le fond de la page vert quand on clique dessus.", solution: "document.getElementById('btn').addEventListener('click', function () { document.body.style.backgroundColor = 'green'; });" },
        quiz: [
          { q: "Que signifie DOM ?", o: ["Un virus", "Le modèle objet de la page", "Un logiciel de bureau", "Un langage de style"], a: 1, e: "Document Object Model : la représentation de la page manipulable en JavaScript." },
          { q: "Quelle méthode écoute un clic ?", o: ["addEventListener", "getClick", "listenAll", "createClick"], a: 0, e: "addEventListener('click', fonction) réagit à l'événement." },
          { q: "Pourquoi préférer textContent à innerHTML pour du texte utilisateur ?", o: ["C'est plus joli", "C'est plus sûr (évite l'injection de code)", "C'est plus long", "Aucune raison"], a: 1, e: "innerHTML interprète le HTML : du code malveillant pourrait s'exécuter." }
        ]
      }
    ]
  }]
}

);
