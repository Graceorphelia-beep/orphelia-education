/* CATÉGORIE B : Bureautique */
(window.COURSES = window.COURSES || []).push(

{
  id: "word", category: "bureautique", icon: "📝", title: "Microsoft Word",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Rédiger, mettre en forme et enregistrer un document professionnel (lettre, CV, rapport).",
  objectives: ["Connaître l'interface de Word", "Saisir et corriger du texte", "Mettre en forme caractères et paragraphes", "Utiliser les styles, listes et tableaux", "Enregistrer et exporter en PDF"],
  chapters: [{
    title: "Chapitre 1 : Premiers pas",
    lessons: [
      {
        id: "word-1", title: "Interface, saisie et enregistrement", duration: "20 min",
        content: `
<h2>L'interface de Word</h2>
<ul>
<li><strong>Le ruban</strong> : les onglets (Accueil, Insertion, Mise en page...) regroupent les commandes.</li>
<li><strong>La page</strong> : la zone blanche où vous écrivez. Le trait clignotant est le <strong>point d'insertion</strong>.</li>
<li><strong>La barre d'état</strong> en bas : nombre de pages, de mots, zoom.</li>
<li><strong>Accès rapide</strong> en haut à gauche : Enregistrer, Annuler, Rétablir.</li>
</ul>
<h2>Saisir du texte</h2>
<ul>
<li>Tapez au kilomètre : Word passe à la ligne <em>automatiquement</em>. N'appuyez sur <code>Entrée</code> qu'à la fin d'un paragraphe.</li>
<li>Un seul espace entre les mots. Pas d'espace avant une virgule ou un point ; une espace avant <code>: ; ! ?</code> (règle française).</li>
<li>Les mots soulignés en rouge ou en bleu signalent une faute d'orthographe ou de grammaire : clic droit pour voir les suggestions.</li>
</ul>
<h2>Sélectionner</h2>
<p>Double-clic sur un mot, triple-clic sur un paragraphe, <code>Ctrl + A</code> pour tout le document.</p>
<h2>Enregistrer</h2>
<p><code>Ctrl + S</code> ou <strong>Fichier → Enregistrer sous</strong>. Choisissez un dossier, un nom clair, puis validez. Enregistrez dès le début et régulièrement.</p>
<div class="callout"><strong>Erreur fréquente.</strong> Appuyer sur Entrée à chaque ligne. Cela casse la mise en page dès que vous modifiez le texte.</div>`,
        example: `<p>Pour une lettre : ouvrez un document vierge, tapez le texte sans appuyer sur Entrée en fin de ligne, puis <code>Ctrl + S</code> et nommez-le <code>lettre-motivation-2025.docx</code>.</p>`,
        exercise: { text: "Rédigez un court paragraphe de présentation (5 lignes) sans appuyer sur Entrée, corrigez les fautes soulignées, puis enregistrez-le sous le nom « presentation.docx ».", solution: "Le texte doit former un seul paragraphe. Faites un clic droit sur chaque mot souligné pour choisir la correction, puis Ctrl+S et saisissez le nom." },
        quiz: [
          { q: "Quand faut-il appuyer sur Entrée ?", o: ["À la fin de chaque ligne", "À la fin d'un paragraphe", "Après chaque mot", "Jamais"], a: 1, e: "Word revient à la ligne seul. Entrée sert à créer un nouveau paragraphe." },
          { q: "Quel raccourci enregistre un document ?", o: ["Ctrl + P", "Ctrl + S", "Ctrl + N", "Ctrl + O"], a: 1, e: "Ctrl + S enregistre." },
          { q: "Que signifie un mot souligné en rouge ?", o: ["Il est important", "Il est peut-être mal orthographié", "Il est en gras", "Il est un lien"], a: 1, e: "C'est le correcteur orthographique qui signale une faute possible." },
          { q: "Comment sélectionne-t-on tout le document ?", o: ["Ctrl + A", "Ctrl + T", "Ctrl + Z", "Alt + A"], a: 0, e: "Ctrl + A sélectionne tout." }
        ]
      },
      {
        id: "word-2", title: "Mise en forme et mise en page", duration: "25 min",
        content: `
<h2>Mettre en forme les caractères</h2>
<p>Sélectionnez le texte, puis onglet <strong>Accueil</strong> :</p>
<ul>
<li><strong>G</strong> gras (<code>Ctrl+G</code>), <em>I</em> italique (<code>Ctrl+I</code>), <u>S</u> souligné (<code>Ctrl+U</code>).</li>
<li>Police et taille (par exemple Calibri 11 ou Arial 12 pour un texte lisible).</li>
<li>Couleur du texte.</li>
</ul>
<h2>Mettre en forme les paragraphes</h2>
<ul>
<li><strong>Alignement</strong> : à gauche, centré, à droite, justifié.</li>
<li><strong>Interligne</strong> : 1,15 ou 1,5 pour aérer.</li>
<li><strong>Listes</strong> à puces ou numérotées.</li>
<li><strong>Retrait</strong> de première ligne.</li>
</ul>
<h2>Les styles : le secret des documents professionnels</h2>
<p>Au lieu de grossir « à la main » un titre, appliquez un <strong>style</strong> : <em>Titre 1</em>, <em>Titre 2</em>, <em>Normal</em>. Avantages : mise en page cohérente, modification de tous les titres en une fois, et création automatique d'une table des matières.</p>
<h2>Mise en page</h2>
<p>Onglet <strong>Mise en page</strong> : marges (2,5 cm par défaut), orientation (portrait/paysage), taille du papier (A4). Onglet <strong>Insertion</strong> : numéro de page, tableau, image.</p>
<h2>Exporter en PDF</h2>
<p><strong>Fichier → Exporter → Créer un document PDF</strong>. Le PDF garde la mise en page sur n'importe quel appareil : idéal pour envoyer un CV.</p>`,
        example: `<p>CV d'une page : votre nom en <em>Titre 1</em> centré, chaque rubrique (Formation, Expérience, Compétences) en <em>Titre 2</em>, listes à puces dessous, puis export en PDF.</p>`,
        exercise: { text: "Créez un CV d'une page : un titre, trois rubriques avec le style Titre 2, une liste à puces par rubrique. Exportez-le en PDF.", solution: "Appliquez Titre 1 à votre nom (Accueil → Styles), Titre 2 aux rubriques, puis utilisez le bouton Puces. Fichier → Exporter → Créer un PDF." },
        quiz: [
          { q: "Pourquoi utiliser les styles de titre ?", o: ["Pour consommer plus de mémoire", "Pour une mise en page cohérente et une table des matières automatique", "Pour imprimer plus vite", "Ils n'ont aucun intérêt"], a: 1, e: "Les styles permettent des modifications globales et une table des matières automatique." },
          { q: "Quel format garde la mise en page sur tous les appareils ?", o: [".docx", ".txt", ".pdf", ".tmp"], a: 2, e: "Le PDF fige la mise en page : idéal pour partager." },
          { q: "Quel raccourci met le texte sélectionné en gras ?", o: ["Ctrl + G (Ctrl + B en anglais)", "Ctrl + J", "Ctrl + Y", "Ctrl + K"], a: 0, e: "Gras = Ctrl + G dans Word en français (Ctrl + B en version anglaise)." },
          { q: "L'orientation « paysage » signifie que la page est :", o: ["Plus haute que large", "Plus large que haute", "Vide", "Imprimée en couleur"], a: 1, e: "En paysage, la largeur dépasse la hauteur." }
        ]
      }
    ]
  }]
},

{
  id: "excel", category: "bureautique", icon: "📈", title: "Microsoft Excel",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Maîtriser le tableur : cellules, formules, fonctions SOMME, MOYENNE, SI et graphiques.",
  objectives: ["Comprendre classeur, feuille, ligne, colonne, cellule", "Saisir données et formules", "Utiliser SOMME, MOYENNE, MIN, MAX, SI", "Comprendre les références relatives et absolues", "Créer un graphique"],
  chapters: [{
    title: "Chapitre 1 : Les bases du tableur",
    lessons: [
      {
        id: "excel-1", title: "Cellules, saisie et formules simples", duration: "20 min",
        content: `
<h2>Le vocabulaire</h2>
<ul>
<li><strong>Classeur</strong> : le fichier Excel (<code>.xlsx</code>).</li>
<li><strong>Feuille</strong> : une page du classeur (onglets en bas).</li>
<li><strong>Colonnes</strong> : lettres A, B, C... <strong>Lignes</strong> : numéros 1, 2, 3...</li>
<li><strong>Cellule</strong> : intersection d'une colonne et d'une ligne. Son adresse est par exemple <code>B3</code>.</li>
<li><strong>Barre de formule</strong> : affiche le contenu réel de la cellule.</li>
</ul>
<h2>Saisir des données</h2>
<p>Cliquez sur une cellule, tapez, puis <code>Entrée</code> (descend) ou <code>Tab</code> (va à droite). Le texte s'aligne à gauche, les nombres à droite.</p>
<h2>Les formules</h2>
<p>Une formule commence <strong>toujours par le signe =</strong>. Excel calcule et met à jour le résultat automatiquement.</p>
<table><tr><th>Opération</th><th>Symbole</th><th>Exemple</th></tr>
<tr><td>Addition</td><td>+</td><td><code>=B2+B3</code></td></tr><tr><td>Soustraction</td><td>-</td><td><code>=B2-B3</code></td></tr>
<tr><td>Multiplication</td><td>*</td><td><code>=B2*B3</code></td></tr><tr><td>Division</td><td>/</td><td><code>=B2/B3</code></td></tr></table>
<div class="callout"><strong>Le grand avantage.</strong> Si vous changez un nombre utilisé dans une formule, le résultat se recalcule seul. Ne tapez donc pas les résultats à la main.</div>
<h2>Recopier une formule</h2>
<p>Sélectionnez la cellule contenant la formule, puis tirez la <strong>poignée de recopie</strong> (petit carré en bas à droite) vers le bas : Excel adapte automatiquement les adresses.</p>`,
        example: `<table><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><td>1</td><td>Produit</td><td>Prix</td><td>Quantité</td><td>Total</td></tr><tr><td>2</td><td>Cahier</td><td>2</td><td>10</td><td>=B2*C2 → 20</td></tr><tr><td>3</td><td>Stylo</td><td>1</td><td>25</td><td>=B3*C3 → 25</td></tr></table>`,
        exercise: { text: "Créez un tableau avec 3 produits, leur prix et leur quantité. Calculez le total de chaque ligne avec une formule, puis recopiez-la vers le bas.", solution: "En D2 tapez =B2*C2 puis Entrée. Cliquez sur D2 et tirez la poignée de recopie jusqu'à D4." },
        quiz: [
          { q: "Par quel signe commence toute formule ?", o: ["+", "=", "#", "@"], a: 1, e: "Sans le signe =, Excel considère que c'est du texte." },
          { q: "À quoi correspond B3 ?", o: ["Ligne B, colonne 3", "Colonne B, ligne 3", "Feuille B, page 3", "Deux cellules"], a: 1, e: "On lit d'abord la lettre de la colonne, puis le numéro de ligne." },
          { q: "Quelle formule multiplie le contenu de B2 par C2 ?", o: ["B2xC2", "=B2*C2", "B2*C2=", "=B2C2"], a: 1, e: "La multiplication s'écrit avec * : =B2*C2." },
          { q: "Que se passe-t-il si vous modifiez B2 ?", o: ["Rien", "Les formules qui l'utilisent se recalculent", "Le fichier est supprimé", "Excel se ferme"], a: 1, e: "Excel recalcule automatiquement." }
        ]
      },
      {
        id: "excel-2", title: "Fonctions, références et graphiques", duration: "25 min",
        content: `
<h2>Les fonctions de base</h2>
<p>Une <strong>fonction</strong> est une formule prête à l'emploi. Elle s'écrit <code>=NOM(plage)</code>. Une <strong>plage</strong> est un groupe de cellules : <code>B2:B10</code> signifie « de B2 à B10 ».</p>
<table><tr><th>Fonction</th><th>Rôle</th><th>Exemple</th></tr>
<tr><td>SOMME</td><td>Additionne</td><td><code>=SOMME(B2:B10)</code></td></tr>
<tr><td>MOYENNE</td><td>Calcule la moyenne</td><td><code>=MOYENNE(B2:B10)</code></td></tr>
<tr><td>MIN / MAX</td><td>Plus petite / plus grande valeur</td><td><code>=MAX(B2:B10)</code></td></tr>
<tr><td>NB</td><td>Compte les nombres</td><td><code>=NB(B2:B10)</code></td></tr></table>
<h2>La fonction SI</h2>
<p><code>=SI(test; valeur_si_vrai; valeur_si_faux)</code></p>
<p>Exemple : <code>=SI(B2&gt;=10;"Admis";"Refusé")</code> affiche « Admis » si la note est d'au moins 10.</p>
<h2>Références relatives et absolues</h2>
<p>Quand on recopie une formule, les adresses <em>changent</em> (références <strong>relatives</strong>). Pour <em>bloquer</em> une cellule, on ajoute des <code>$</code> : <code>$B$1</code> (référence <strong>absolue</strong>). Raccourci : touche <code>F4</code> après avoir cliqué sur l'adresse.</p>
<div class="callout"><strong>Exemple.</strong> Pour appliquer une TVA stockée en B1 à une colonne de prix : <code>=C4*$B$1</code>. En recopiant vers le bas, C4 devient C5, C6..., mais $B$1 reste fixe.</div>
<h2>Créer un graphique</h2>
<p>Sélectionnez les données (avec les titres), puis <strong>Insertion → Graphiques recommandés</strong>. Colonnes pour comparer, courbe pour une évolution dans le temps, secteurs pour des parts d'un total.</p>
<div class="callout"><strong>Note.</strong> Dans certaines versions anglaises d'Excel, les séparateurs sont des virgules (<code>=SUM(B2,B10)</code>) et les noms de fonctions changent (SOMME → SUM, MOYENNE → AVERAGE, SI → IF).</div>`,
        example: `<p>Tableau de notes : en B2:B6 les notes. <code>=MOYENNE(B2:B6)</code> donne la moyenne, <code>=MAX(B2:B6)</code> la meilleure note, et en C2 <code>=SI(B2&gt;=10;"Admis";"Refusé")</code> recopiée vers le bas.</p>`,
        exercise: { text: "Saisissez les notes 12, 8, 15, 10, 6 en B2:B6. Calculez la somme, la moyenne et la note maximale, puis affichez « Admis » ou « Refusé » pour chaque note.", solution: "Somme = 51, moyenne = 10,2, maximum = 15. Résultats SI : Admis, Refusé, Admis, Admis, Refusé." },
        quiz: [
          { q: "Que signifie B2:B10 ?", o: ["Seulement B2 et B10", "Toutes les cellules de B2 à B10", "La somme de B2 et B10", "Une erreur"], a: 1, e: "Les deux-points désignent une plage continue." },
          { q: "Que calcule =MOYENNE(A1:A4) si A1:A4 contient 10, 20, 30, 40 ?", o: ["25", "100", "10", "40"], a: 0, e: "(10+20+30+40) ÷ 4 = 25." },
          { q: "À quoi servent les signes $ dans $B$1 ?", o: ["À afficher des euros", "À bloquer la référence lors de la recopie", "À supprimer B1", "À mettre en gras"], a: 1, e: "$ rend la référence absolue : elle ne change pas à la recopie." },
          { q: "Que renvoie =SI(5>=10;\"Admis\";\"Refusé\") ?", o: ["Admis", "Refusé", "5", "Erreur"], a: 1, e: "5 n'est pas supérieur ou égal à 10, donc le résultat est « Refusé »." }
        ]
      }
    ]
  }]
},

{
  id: "powerpoint", category: "bureautique", icon: "🎞️", title: "Microsoft PowerPoint",
  level: "Débutant", access: "free", status: "soon", popular: false,
  description: "Créer des présentations claires et professionnelles. Leçons en cours de rédaction.",
  objectives: ["Créer des diapositives lisibles", "Utiliser mises en page et thèmes", "Insérer images et schémas", "Présenter avec assurance"],
  chapters: []
},

{
  id: "access", category: "bureautique", icon: "🗃️", title: "Microsoft Access",
  level: "Intermédiaire", access: "free", status: "soon", popular: false,
  description: "Concevoir des bases de données : tables, requêtes, formulaires. Leçons en cours de rédaction.",
  objectives: ["Comprendre une base de données", "Créer des tables et des relations", "Écrire des requêtes simples", "Construire des formulaires"],
  chapters: []
}

);
