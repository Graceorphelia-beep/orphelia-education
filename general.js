/* CATÉGORIE A : Informatique générale */
(window.COURSES = window.COURSES || []).push(

{
  id: "intro-informatique", category: "general", icon: "🧠", title: "Introduction à l'informatique",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Comprendre ce qu'est l'informatique, comment fonctionne un ordinateur et le vocabulaire de base.",
  objectives: ["Expliquer ce qu'est l'informatique et à quoi elle sert", "Distinguer matériel et logiciel", "Comprendre le rôle des données et de l'information", "Utiliser correctement le vocabulaire de base"],
  chapters: [{
    title: "Chapitre 1 : Les fondamentaux",
    lessons: [
      {
        id: "intro-1", title: "Qu'est-ce que l'informatique ?", duration: "15 min",
        content: `
<h2>Définition</h2>
<p>Le mot <strong>informatique</strong> vient de la fusion de « <em>information</em> » et « <em>automatique</em> ». C'est la science qui permet de <strong>traiter l'information de façon automatique</strong> grâce à des machines : les ordinateurs.</p>
<p>Concrètement, un ordinateur reçoit des informations, les traite, puis donne un résultat. On résume cela par trois étapes :</p>
<figure class="fig"><svg viewBox="0 0 560 120" role="img" aria-label="Schéma entrée, traitement, sortie"><defs><marker id="ar" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 z" fill="#c9a24a"/></marker></defs>
<rect x="10" y="30" width="150" height="60" rx="10" fill="#e6f3ec" stroke="#0f6b46" stroke-width="2"/><text x="85" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="#0a3324">ENTRÉE</text>
<rect x="205" y="30" width="150" height="60" rx="10" fill="#0f6b46"/><text x="280" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">TRAITEMENT</text>
<rect x="400" y="30" width="150" height="60" rx="10" fill="#e6f3ec" stroke="#0f6b46" stroke-width="2"/><text x="475" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="#0a3324">SORTIE</text>
<line x1="162" y1="60" x2="203" y2="60" stroke="#c9a24a" stroke-width="3" marker-end="url(#ar)"/><line x1="357" y1="60" x2="398" y2="60" stroke="#c9a24a" stroke-width="3" marker-end="url(#ar)"/></svg>
<figcaption>Le cycle de base de tout système informatique.</figcaption></figure>
<ul>
<li><strong>Entrée</strong> : on donne des informations (clavier, souris, micro, appareil photo).</li>
<li><strong>Traitement</strong> : le processeur effectue des calculs et des opérations.</li>
<li><strong>Sortie</strong> : on obtient un résultat (écran, imprimante, haut-parleur).</li>
</ul>
<h2>À quoi sert l'informatique ?</h2>
<p>Elle est partout : écrire un document, payer avec son téléphone, communiquer avec ses proches, étudier, gérer un commerce, soigner des patients, piloter un avion. Apprendre l'informatique, c'est acquérir un outil utile dans presque tous les métiers.</p>
<div class="callout"><strong>À retenir.</strong> L'ordinateur n'est pas « intelligent » : il exécute très vite et sans erreur des instructions données par des humains.</div>`,
        example: `<p>Vous tapez <code>2 + 3</code> sur une calculatrice. <strong>Entrée</strong> : les touches 2, +, 3. <strong>Traitement</strong> : le calcul. <strong>Sortie</strong> : l'écran affiche 5.</p>`,
        exercise: { text: "Pour chacune de ces situations, identifiez l'entrée, le traitement et la sortie : (a) vous prenez une photo avec votre téléphone ; (b) vous imprimez une lettre.", solution: "(a) Entrée : la lumière captée par l'appareil photo. Traitement : le téléphone transforme l'image en fichier. Sortie : la photo affichée à l'écran. (b) Entrée : le document et la commande « Imprimer ». Traitement : l'ordinateur prépare les données pour l'imprimante. Sortie : la feuille imprimée." },
        quiz: [
          { q: "Le mot « informatique » vient de la fusion de :", o: ["Ordinateur et téléphone", "Information et automatique", "Internet et mathématique", "Informer et électrique"], a: 1, e: "Informatique = information + automatique : le traitement automatique de l'information." },
          { q: "Quelles sont les trois étapes de base d'un système informatique ?", o: ["Allumer, écrire, éteindre", "Entrée, traitement, sortie", "Clavier, souris, écran", "Envoyer, recevoir, supprimer"], a: 1, e: "Toute machine informatique reçoit des données (entrée), les traite, puis produit un résultat (sortie)." },
          { q: "L'imprimante est un périphérique de :", o: ["Entrée", "Traitement", "Sortie", "Stockage uniquement"], a: 2, e: "L'imprimante produit un résultat sur papier : c'est un périphérique de sortie." }
        ]
      },
      {
        id: "intro-2", title: "Matériel et logiciel", duration: "15 min",
        content: `
<h2>Le matériel (hardware)</h2>
<p>Le <strong>matériel</strong>, c'est tout ce que l'on peut toucher : l'écran, le clavier, la souris, mais aussi les composants à l'intérieur de l'ordinateur.</p>
<table><tr><th>Composant</th><th>Rôle</th></tr>
<tr><td>Processeur (CPU)</td><td>Le « cerveau » : exécute les calculs.</td></tr>
<tr><td>Mémoire vive (RAM)</td><td>Mémoire de travail temporaire : se vide à l'extinction.</td></tr>
<tr><td>Stockage (disque dur, SSD)</td><td>Conserve durablement vos fichiers et programmes.</td></tr>
<tr><td>Carte mère</td><td>Relie tous les composants entre eux.</td></tr>
<tr><td>Alimentation</td><td>Fournit l'électricité.</td></tr></table>
<h2>Le logiciel (software)</h2>
<p>Le <strong>logiciel</strong> est l'ensemble des programmes qui font fonctionner la machine. On ne peut pas le toucher.</p>
<ul>
<li><strong>Système d'exploitation</strong> : Windows, Android, iOS, macOS, Linux. Il fait fonctionner l'ordinateur et gère les autres programmes.</li>
<li><strong>Applications</strong> : Word, navigateur Internet, WhatsApp, jeux...</li>
</ul>
<div class="callout"><strong>Image simple.</strong> Le matériel est le corps ; le logiciel est la pensée qui lui dit quoi faire. Sans logiciel, l'ordinateur ne sert à rien.</div>
<h2>RAM ou stockage ?</h2>
<p>Beaucoup de débutants confondent les deux. La RAM, c'est votre bureau de travail : ce qui est dessus est accessible tout de suite, mais on le débarrasse en fin de journée. Le stockage, c'est l'armoire où l'on range les documents pour longtemps.</p>`,
        example: `<p>Vous écrivez une lettre dans Word (<strong>logiciel</strong>) sur un ordinateur portable (<strong>matériel</strong>). Tant que vous n'avez pas cliqué sur « Enregistrer », la lettre n'existe que dans la <strong>RAM</strong>. Si le courant se coupe, elle est perdue. Une fois enregistrée, elle est sur le <strong>stockage</strong>.</p>`,
        exercise: { text: "Classez en matériel ou logiciel : clavier, Windows, écran, Excel, souris, Google Chrome, disque dur.", solution: "Matériel : clavier, écran, souris, disque dur. Logiciel : Windows, Excel, Google Chrome." },
        quiz: [
          { q: "Lequel de ces éléments est un logiciel ?", o: ["La souris", "Le processeur", "Windows", "L'écran"], a: 2, e: "Windows est un système d'exploitation, donc un logiciel." },
          { q: "La mémoire RAM :", o: ["Conserve vos fichiers pendant des années", "Est la mémoire de travail temporaire", "Sert à imprimer", "Relie l'ordinateur à Internet"], a: 1, e: "La RAM est temporaire : son contenu disparaît quand l'ordinateur s'éteint." },
          { q: "Où sont conservés durablement vos documents ?", o: ["Dans la RAM", "Dans le processeur", "Sur le stockage (disque dur ou SSD)", "Sur l'écran"], a: 2, e: "Le disque dur ou le SSD conserve les fichiers même ordinateur éteint." },
          { q: "Android est :", o: ["Un composant matériel", "Un système d'exploitation", "Un clavier", "Un site Web"], a: 1, e: "Android est le système d'exploitation de nombreux téléphones." }
        ]
      }
    ]
  }, {
    title: "Chapitre 2 : Les données",
    lessons: [
      {
        id: "intro-3", title: "Données, information et fichiers", duration: "12 min",
        content: `
<h2>Donnée ou information ?</h2>
<p>Une <strong>donnée</strong> est un élément brut : « 15 », « Marie », « 2025 ». Seule, elle ne dit pas grand-chose. Une <strong>information</strong> est une donnée avec un sens : « Marie a 15 ans ».</p>
<h2>Le langage binaire</h2>
<p>Un ordinateur ne comprend que deux états : le courant passe (<strong>1</strong>) ou ne passe pas (<strong>0</strong>). Un 0 ou un 1 s'appelle un <strong>bit</strong>. Huit bits forment un <strong>octet</strong>. Textes, images et sons sont tous transformés en suites de 0 et de 1.</p>
<table><tr><th>Unité</th><th>Valeur approximative</th></tr>
<tr><td>1 octet</td><td>Une lettre</td></tr><tr><td>1 Ko (kilooctet)</td><td>1 000 octets : quelques lignes de texte</td></tr>
<tr><td>1 Mo (mégaoctet)</td><td>1 000 Ko : une photo ou une chanson courte</td></tr>
<tr><td>1 Go (gigaoctet)</td><td>1 000 Mo : plusieurs heures de musique</td></tr>
<tr><td>1 To (téraoctet)</td><td>1 000 Go : des milliers de photos</td></tr></table>
<h2>Les fichiers</h2>
<p>Un <strong>fichier</strong> est un ensemble de données enregistré sous un nom. L'extension (la fin du nom) indique le type : <code>.docx</code> (Word), <code>.xlsx</code> (Excel), <code>.jpg</code> (image), <code>.mp3</code> (son), <code>.pdf</code> (document).</p>`,
        example: `<p>Le nom <code>cv-marie.pdf</code> : « cv-marie » est le nom choisi, « .pdf » est l'extension qui indique un document PDF.</p>`,
        exercise: { text: "Une clé USB fait 16 Go. Une photo pèse environ 4 Mo. Combien de photos peut-elle contenir environ ?", solution: "16 Go = 16 000 Mo. 16 000 ÷ 4 = environ 4 000 photos." },
        quiz: [
          { q: "Huit bits forment :", o: ["Un kilooctet", "Un octet", "Un mégaoctet", "Un fichier"], a: 1, e: "8 bits = 1 octet." },
          { q: "Que signifie l'extension .xlsx ?", o: ["Un fichier Excel", "Une image", "Un son", "Un site Internet"], a: 0, e: ".xlsx est l'extension des classeurs Excel." },
          { q: "Qu'est-ce qu'une information, par rapport à une donnée ?", o: ["Une donnée sans aucun sens", "Une donnée qui a un sens", "Un fichier supprimé", "Un virus"], a: 1, e: "Une information est une donnée interprétée : « Marie a 15 ans »." }
        ]
      }
    ]
  }]
},

{
  id: "decouverte-ordinateur", category: "general", icon: "🖥️", title: "Découverte de l'ordinateur",
  level: "Débutant", access: "free", status: "ready", popular: false,
  description: "Allumer, utiliser et éteindre un ordinateur ; maîtriser le clavier et la souris.",
  objectives: ["Identifier les parties d'un ordinateur", "Allumer et éteindre correctement", "Utiliser la souris et le clavier", "Connaître les raccourcis clavier essentiels"],
  chapters: [{
    title: "Chapitre 1 : Prendre en main",
    lessons: [
      {
        id: "ordi-1", title: "Les parties de l'ordinateur et son démarrage", duration: "15 min",
        content: `
<h2>Les éléments que vous voyez</h2>
<ul>
<li><strong>L'unité centrale</strong> (ou le boîtier) contient les composants. Sur un portable, tout est réuni dans un seul appareil.</li>
<li><strong>L'écran</strong> affiche les résultats.</li>
<li><strong>Le clavier</strong> sert à saisir du texte et des commandes.</li>
<li><strong>La souris</strong> (ou le pavé tactile) déplace le pointeur.</li>
<li><strong>Les ports</strong> : USB, HDMI, prise casque, prise de charge.</li>
</ul>
<h2>Allumer</h2>
<ol><li>Vérifiez que l'ordinateur est branché (ou la batterie chargée).</li><li>Appuyez une fois sur le bouton d'alimentation.</li><li>Attendez l'écran d'accueil, puis saisissez votre mot de passe si besoin.</li></ol>
<h2>Éteindre correctement</h2>
<p>Ne coupez <strong>jamais</strong> le courant brutalement : vous risquez de perdre du travail ou d'abîmer les fichiers système. Enregistrez vos documents, puis utilisez le menu <strong>Démarrer</strong>, le bouton <strong>Marche/Arrêt</strong> et <strong>Arrêter</strong>.</p>
<div class="callout"><strong>Veille ou arrêt ?</strong> La <em>mise en veille</em> met l'ordinateur en pause pour reprendre vite. L'<em>arrêt</em> le coupe complètement. Éteignez complètement au moins de temps en temps.</div>`,
        example: `<p>Vous terminez votre travail : vous enregistrez le document, fermez les programmes, puis Démarrer → Marche/Arrêt → Arrêter.</p>`,
        exercise: { text: "Listez dans l'ordre les actions à faire avant d'éteindre votre ordinateur.", solution: "1) Enregistrer les documents ouverts. 2) Fermer les programmes. 3) Ouvrir le menu Démarrer. 4) Choisir Marche/Arrêt puis Arrêter. 5) Attendre l'extinction complète de l'écran." },
        quiz: [
          { q: "Pourquoi ne faut-il pas couper brutalement le courant ?", o: ["Cela use l'écran seulement", "On peut perdre du travail et abîmer des fichiers", "Cela efface Internet", "Il n'y a aucun risque"], a: 1, e: "Une coupure brutale peut corrompre des fichiers et faire perdre le travail non enregistré." },
          { q: "Que fait la mise en veille ?", o: ["Supprime les fichiers", "Met l'ordinateur en pause pour reprendre vite", "Coupe complètement l'ordinateur", "Active Internet"], a: 1, e: "La veille économise l'énergie tout en gardant la session prête à reprendre." },
          { q: "Quel élément sert à saisir du texte ?", o: ["L'écran", "Le clavier", "L'imprimante", "Le haut-parleur"], a: 1, e: "Le clavier est le périphérique de saisie du texte." }
        ]
      },
      {
        id: "ordi-2", title: "La souris et le clavier", duration: "20 min",
        content: `
<h2>La souris</h2>
<table><tr><th>Action</th><th>Effet</th></tr>
<tr><td>Clic gauche</td><td>Sélectionner un élément.</td></tr>
<tr><td>Double-clic</td><td>Ouvrir un fichier, un dossier ou un programme.</td></tr>
<tr><td>Clic droit</td><td>Afficher le menu contextuel (copier, renommer, propriétés...).</td></tr>
<tr><td>Glisser-déposer</td><td>Maintenir le clic gauche et déplacer un élément.</td></tr>
<tr><td>Molette</td><td>Faire défiler la page.</td></tr></table>
<h2>Le clavier</h2>
<ul>
<li><strong>Zone des lettres</strong> et <strong>pavé numérique</strong> (à droite).</li>
<li><strong>Majuscule (Shift ⇧)</strong> : lettres majuscules et symboles. <strong>Verr. Maj</strong> : majuscules en continu.</li>
<li><strong>Espace</strong>, <strong>Entrée</strong> (nouvelle ligne, valider), <strong>Retour arrière</strong> (efface à gauche), <strong>Suppr</strong> (efface à droite).</li>
<li><strong>Échap</strong> : annuler. <strong>Tab</strong> : passer au champ suivant.</li>
</ul>
<h2>Raccourcis indispensables</h2>
<table><tr><th>Raccourci</th><th>Action</th></tr>
<tr><td><code>Ctrl + C</code></td><td>Copier</td></tr><tr><td><code>Ctrl + X</code></td><td>Couper</td></tr><tr><td><code>Ctrl + V</code></td><td>Coller</td></tr>
<tr><td><code>Ctrl + Z</code></td><td>Annuler la dernière action</td></tr><tr><td><code>Ctrl + S</code></td><td>Enregistrer</td></tr>
<tr><td><code>Ctrl + A</code></td><td>Tout sélectionner</td></tr><tr><td><code>Ctrl + F</code></td><td>Rechercher</td></tr></table>
<div class="callout"><strong>Astuce.</strong> Sur Mac, la touche <code>Cmd</code> remplace généralement <code>Ctrl</code>.</div>`,
        example: `<p>Vous avez écrit un texte au mauvais endroit : sélectionnez-le, <code>Ctrl + X</code> pour le couper, cliquez au bon endroit, <code>Ctrl + V</code> pour le coller. Une erreur ? <code>Ctrl + Z</code>.</p>`,
        exercise: { text: "Ouvrez un éditeur de texte (Bloc-notes). Écrivez votre prénom, copiez-le avec Ctrl+C, collez-le trois fois avec Ctrl+V, puis annulez la dernière action avec Ctrl+Z.", solution: "Vous devez obtenir votre prénom écrit deux fois après l'annulation. Si ce n'est pas le cas, recommencez lentement en observant l'effet de chaque raccourci." },
        quiz: [
          { q: "Quel raccourci permet de copier ?", o: ["Ctrl + V", "Ctrl + C", "Ctrl + Z", "Ctrl + S"], a: 1, e: "Ctrl + C copie, Ctrl + V colle." },
          { q: "Que fait un double-clic sur un dossier ?", o: ["Il le supprime", "Il l'ouvre", "Il le renomme", "Il l'imprime"], a: 1, e: "Le double-clic ouvre l'élément." },
          { q: "Quel raccourci annule la dernière action ?", o: ["Ctrl + A", "Ctrl + F", "Ctrl + Z", "Ctrl + X"], a: 2, e: "Ctrl + Z annule la dernière action." },
          { q: "Le clic droit sert à :", o: ["Éteindre l'ordinateur", "Afficher un menu contextuel", "Fermer Windows", "Augmenter le volume"], a: 1, e: "Le clic droit ouvre un menu d'actions liées à l'élément cliqué." }
        ]
      }
    ]
  }]
},

{
  id: "windows", category: "general", icon: "🪟", title: "Windows",
  level: "Débutant", access: "free", status: "ready", popular: false,
  description: "Se repérer dans Windows : bureau, menu Démarrer, fenêtres, paramètres.",
  objectives: ["Reconnaître les éléments du bureau", "Utiliser le menu Démarrer et la barre des tâches", "Gérer des fenêtres", "Régler quelques paramètres utiles"],
  chapters: [{
    title: "Chapitre 1 : L'environnement Windows",
    lessons: [
      {
        id: "win-1", title: "Le bureau, le menu Démarrer et la barre des tâches", duration: "15 min",
        content: `
<h2>Le bureau</h2>
<p>C'est l'écran principal qui s'affiche après la connexion. Il contient le <strong>fond d'écran</strong>, des <strong>icônes</strong> (raccourcis vers des programmes ou fichiers) et la <strong>corbeille</strong>.</p>
<h2>La barre des tâches</h2>
<p>Elle se trouve en bas de l'écran. Vous y trouvez : le bouton <strong>Démarrer</strong>, la <strong>recherche</strong>, les icônes des programmes ouverts ou épinglés, et à droite la <strong>zone de notification</strong> (heure, volume, réseau, batterie).</p>
<h2>Le menu Démarrer</h2>
<p>Il donne accès à tous vos programmes, paramètres et à l'arrêt de l'ordinateur. Pour trouver rapidement un programme : appuyez sur la touche <strong>Windows ⊞</strong> et tapez son nom (ex. « Word »).</p>
<h2>La corbeille</h2>
<p>Un fichier supprimé va d'abord dans la <strong>corbeille</strong>. Vous pouvez l'y récupérer (clic droit → Restaurer). Il n'est définitivement effacé qu'en vidant la corbeille.</p>
<div class="callout"><strong>Astuce.</strong> Les icônes du bureau sont des <em>raccourcis</em> : supprimer un raccourci ne supprime pas le programme.</div>`,
        example: `<p>Pour ouvrir la calculatrice : touche ⊞, tapez « calculatrice », appuyez sur Entrée.</p>`,
        exercise: { text: "Trouvez et ouvrez trois programmes (Bloc-notes, Calculatrice, Paint) uniquement avec la touche Windows et la recherche.", solution: "Appuyez sur ⊞, tapez le nom du programme, puis Entrée. Répétez pour chaque programme." },
        quiz: [
          { q: "Où se trouve l'heure et le volume ?", o: ["Dans la corbeille", "Dans la zone de notification", "Dans le menu clic droit du bureau", "Sur le fond d'écran"], a: 1, e: "La zone de notification, à droite de la barre des tâches, affiche l'heure, le volume, le réseau et la batterie." },
          { q: "Un fichier supprimé va d'abord :", o: ["Dans Internet", "Dans la corbeille", "Dans le menu Démarrer", "Chez le fournisseur d'accès"], a: 1, e: "La corbeille permet de restaurer un fichier supprimé par erreur." },
          { q: "Supprimer l'icône d'un programme sur le bureau :", o: ["Désinstalle toujours le programme", "Supprime seulement le raccourci", "Éteint l'ordinateur", "Supprime Windows"], a: 1, e: "L'icône est un raccourci : le programme reste installé." }
        ]
      },
      {
        id: "win-2", title: "Gérer les fenêtres et les paramètres", duration: "15 min",
        content: `
<h2>Les fenêtres</h2>
<p>Chaque programme s'ouvre dans une <strong>fenêtre</strong>. En haut à droite, trois boutons :</p>
<ul><li><strong>Réduire (–)</strong> : cache la fenêtre dans la barre des tâches.</li><li><strong>Agrandir / Restaurer (☐)</strong> : plein écran ou taille normale.</li><li><strong>Fermer (✕)</strong> : quitte le programme.</li></ul>
<p>Pour déplacer une fenêtre : glissez sa <strong>barre de titre</strong>. Pour la redimensionner : tirez sur ses bords.</p>
<h2>Passer d'une fenêtre à l'autre</h2>
<p><code>Alt + Tab</code> permet de basculer rapidement entre programmes ouverts. <code>Windows + D</code> affiche le bureau.</p>
<h2>Les paramètres</h2>
<p>Ouvrez <strong>Démarrer → Paramètres</strong> (ou <code>Windows + I</code>). Rubriques utiles :</p>
<ul><li><strong>Système</strong> : écran, son, batterie, stockage.</li><li><strong>Réseau et Internet</strong> : Wi-Fi.</li><li><strong>Personnalisation</strong> : fond d'écran, couleurs.</li><li><strong>Applications</strong> : désinstaller un programme.</li><li><strong>Comptes</strong> : mot de passe.</li><li><strong>Windows Update</strong> : mises à jour de sécurité.</li></ul>
<div class="callout"><strong>Important.</strong> Faites les mises à jour : elles corrigent des failles de sécurité.</div>`,
        example: `<p>Vous écrivez un texte et consultez une page Web : utilisez <code>Alt + Tab</code> pour passer de l'un à l'autre sans fermer aucun programme.</p>`,
        exercise: { text: "Ouvrez deux programmes, réduisez-en un, déplacez l'autre, puis revenez au premier avec Alt + Tab.", solution: "Cliquez sur « – » pour réduire, glissez la barre de titre pour déplacer, puis maintenez Alt et appuyez sur Tab pour sélectionner le programme réduit." },
        quiz: [
          { q: "Quel bouton ferme réellement un programme ?", o: ["Réduire (–)", "Agrandir (☐)", "Fermer (✕)", "Aucun"], a: 2, e: "Réduire cache seulement la fenêtre ; Fermer quitte le programme." },
          { q: "Quel raccourci passe d'un programme ouvert à un autre ?", o: ["Alt + Tab", "Ctrl + P", "Ctrl + B", "Tab seul"], a: 0, e: "Alt + Tab bascule entre les fenêtres ouvertes." },
          { q: "Pourquoi faire les mises à jour Windows ?", o: ["Pour changer la couleur du bureau", "Pour corriger des failles de sécurité et des bugs", "Pour supprimer ses fichiers", "Pour accélérer Internet à coup sûr"], a: 1, e: "Les mises à jour apportent des correctifs de sécurité et de stabilité." }
        ]
      }
    ]
  }]
},

{
  id: "fichiers-dossiers", category: "general", icon: "🗂️", title: "Gestion des fichiers et dossiers",
  level: "Débutant", access: "free", status: "ready", popular: false,
  description: "Créer, nommer, ranger, copier, déplacer et retrouver ses fichiers avec méthode.",
  objectives: ["Créer et organiser des dossiers", "Copier, déplacer, renommer, supprimer", "Choisir de bons noms de fichiers", "Retrouver un fichier et faire une sauvegarde"],
  chapters: [{
    title: "Chapitre 1 : Organiser son travail",
    lessons: [
      {
        id: "fich-1", title: "L'Explorateur et l'arborescence", duration: "15 min",
        content: `
<h2>L'Explorateur de fichiers</h2>
<p>Sous Windows, ouvrez-le avec <code>Windows + E</code>. Il affiche vos dossiers à gauche et leur contenu à droite.</p>
<h2>Dossiers et sous-dossiers</h2>
<p>Un <strong>dossier</strong> sert à regrouper des fichiers, comme une chemise en carton. Un dossier peut en contenir d'autres : on parle d'<strong>arborescence</strong>.</p>
<figure class="fig"><svg viewBox="0 0 520 210" role="img" aria-label="Arborescence de dossiers">
<g font-size="15" fill="#0a3324"><text x="10" y="24" font-weight="700">📁 Documents</text>
<text x="40" y="58">📁 Cours</text><text x="80" y="88">📄 word-lecon1.docx</text><text x="80" y="118">📄 excel-exercice.xlsx</text>
<text x="40" y="152">📁 Administratif</text><text x="80" y="182">📄 cv-marie.pdf</text></g>
<path d="M22 30 V148 M22 54 H36 M22 148 H36 M52 64 V114 M52 84 H76 M52 114 H76 M52 158 V178 M52 178 H76" stroke="#c9a24a" stroke-width="2" fill="none"/></svg>
<figcaption>Un dossier « Documents » qui contient deux sous-dossiers.</figcaption></figure>
<h2>Les actions de base</h2>
<table><tr><th>Action</th><th>Comment faire</th></tr>
<tr><td>Créer un dossier</td><td>Clic droit dans un espace vide → Nouveau → Dossier</td></tr>
<tr><td>Renommer</td><td>Sélectionner, touche <code>F2</code>, taper le nom, Entrée</td></tr>
<tr><td>Copier</td><td><code>Ctrl + C</code> puis <code>Ctrl + V</code> ailleurs</td></tr>
<tr><td>Déplacer</td><td><code>Ctrl + X</code> puis <code>Ctrl + V</code>, ou glisser-déposer</td></tr>
<tr><td>Supprimer</td><td>Touche <code>Suppr</code> (envoie à la corbeille)</td></tr></table>
<div class="callout"><strong>Différence.</strong> Copier laisse l'original en place ; déplacer le retire de son ancien emplacement.</div>`,
        example: `<p>Vous voulez ranger vos cours : créez un dossier <code>Cours</code> dans Documents, puis glissez-y vos fichiers de cours.</p>`,
        exercise: { text: "Dans Documents, créez la structure : Formation → Informatique et Formation → Bureautique. Placez-y un fichier test dans chaque dossier.", solution: "Créez « Formation », ouvrez-le, créez deux sous-dossiers « Informatique » et « Bureautique ». Utilisez le clic droit → Nouveau → Document texte pour créer un fichier test dans chacun." },
        quiz: [
          { q: "Quel raccourci ouvre l'Explorateur de fichiers ?", o: ["Windows + E", "Windows + D", "Ctrl + E", "Alt + F4"], a: 0, e: "Windows + E ouvre l'Explorateur." },
          { q: "Quelle touche permet de renommer un fichier sélectionné ?", o: ["F1", "F2", "F5", "Échap"], a: 1, e: "F2 passe le nom en mode modification." },
          { q: "Quelle différence entre copier et déplacer ?", o: ["Aucune", "Copier laisse l'original, déplacer le retire de l'ancien emplacement", "Déplacer duplique, copier supprime", "Copier supprime le fichier"], a: 1, e: "Après un déplacement, le fichier n'existe plus à l'ancien emplacement." }
        ]
      },
      {
        id: "fich-2", title: "Bien nommer, retrouver et sauvegarder", duration: "15 min",
        content: `
<h2>Choisir de bons noms</h2>
<ul>
<li>Donnez un nom <strong>clair</strong> : <code>facture-electricite-2025-03.pdf</code> vaut mieux que <code>doc1.pdf</code>.</li>
<li>Évitez les caractères interdits : <code>\\ / : * ? " &lt; &gt; |</code></li>
<li>Pour trier par date, écrivez l'année d'abord : <code>2025-03-15</code>.</li>
<li>Ne changez pas l'extension (<code>.docx</code>, <code>.jpg</code>...) sinon le fichier ne s'ouvrira plus.</li>
</ul>
<h2>Retrouver un fichier</h2>
<p>Dans l'Explorateur, utilisez la <strong>barre de recherche</strong> en haut à droite. Tapez une partie du nom. Vous pouvez aussi trier par date, nom ou taille.</p>
<h2>Sauvegarder</h2>
<p>Un ordinateur peut tomber en panne, être volé ou perdu. Appliquez la règle simple : <strong>vos documents importants doivent exister à deux endroits au moins</strong>. Par exemple : sur l'ordinateur <em>et</em> sur une clé USB ou un disque externe.</p>
<div class="callout"><strong>Bon réflexe.</strong> Faites une copie de vos fichiers importants une fois par semaine.</div>`,
        example: `<p>Un dossier de cours bien organisé : <code>2025-formation/informatique/01-intro.docx</code>, <code>02-windows.docx</code>...</p>`,
        exercise: { text: "Corrigez ces mauvais noms : « Nouveau document (3).docx », « photo ???.jpg », « CV final final 2.pdf ».", solution: "Par exemple : « lettre-motivation-2025-03.docx », « photo-famille-2025.jpg » (le ? est interdit), « cv-marie-2025.pdf »." },
        quiz: [
          { q: "Quel nom de fichier est le plus clair ?", o: ["doc1.docx", "nouveau.docx", "rapport-ventes-2025-03.docx", "fichier (2).docx"], a: 2, e: "Un bon nom décrit le contenu et la date." },
          { q: "Quel caractère est interdit dans un nom de fichier Windows ?", o: ["Le tiret -", "Le point d'interrogation ?", "Le chiffre 5", "La lettre A"], a: 1, e: "Les caractères \\ / : * ? \" < > | sont interdits." },
          { q: "La règle de sauvegarde de base est :", o: ["Garder un seul exemplaire", "Avoir les documents importants à deux endroits au moins", "Les envoyer à des inconnus", "Ne jamais les copier"], a: 1, e: "Deux copies réduisent fortement le risque de tout perdre." }
        ]
      }
    ]
  }]
}

);
