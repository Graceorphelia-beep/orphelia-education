/* CATÉGORIE D : Internet et numérique */
(window.COURSES = window.COURSES || []).push(

{
  id: "internet", category: "internet", icon: "🌍", title: "Utilisation d'Internet",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Comprendre Internet, utiliser un navigateur, faire des recherches efficaces et évaluer une source.",
  objectives: ["Différencier Internet et le Web", "Utiliser un navigateur", "Faire des recherches efficaces", "Vérifier la fiabilité d'une information"],
  chapters: [{
    title: "Chapitre 1 : Naviguer sur le Web",
    lessons: [
      {
        id: "net-1", title: "Internet, Web et navigateur", duration: "15 min",
        content: `
<h2>Internet n'est pas le Web</h2>
<p><strong>Internet</strong> est le réseau mondial qui relie des millions d'ordinateurs entre eux. Le <strong>Web</strong> (World Wide Web) est un <em>service</em> qui fonctionne sur Internet : les pages et sites que l'on visite. Le courrier électronique, les appels vidéo ou les jeux en ligne utilisent aussi Internet.</p>
<h2>Comment ça marche ?</h2>
<ol>
<li>Vous tapez une adresse dans le navigateur.</li>
<li>Votre appareil contacte votre <strong>fournisseur d'accès</strong> (opérateur).</li>
<li>La demande atteint le <strong>serveur</strong> (un ordinateur qui héberge le site).</li>
<li>Le serveur renvoie la page, que votre navigateur affiche.</li>
</ol>
<h2>Le navigateur</h2>
<p>C'est le logiciel pour afficher les pages : Chrome, Firefox, Edge, Safari. Éléments à connaître :</p>
<ul><li><strong>La barre d'adresse</strong> (URL).</li><li><strong>Les onglets</strong> pour ouvrir plusieurs pages.</li><li><strong>Les favoris</strong> pour retrouver un site.</li><li><strong>L'historique</strong> des pages visitées.</li></ul>
<h2>Lire une adresse (URL)</h2>
<p><code>https://www.exemple.org/formations/word.html</code></p>
<ul><li><code>https</code> : protocole sécurisé (cadenas dans la barre).</li><li><code>www.exemple.org</code> : nom de domaine du site.</li><li><code>/formations/word.html</code> : la page précise.</li></ul>
<div class="callout"><strong>Sécurité.</strong> Préférez les sites en <code>https</code>, surtout pour saisir un mot de passe.</div>`,
        example: `<p>Pour consulter la météo : ouvrez le navigateur, tapez l'adresse d'un site de météo, appuyez sur Entrée, et ajoutez-le en favori avec <code>Ctrl + D</code>.</p>`,
        exercise: { text: "Ouvrez trois onglets (un site d'actualités, un moteur de recherche, un dictionnaire en ligne), ajoutez-en un en favori et passez d'un onglet à l'autre avec Ctrl + Tab.", solution: "Ctrl + T ouvre un onglet, Ctrl + D ajoute un favori, Ctrl + Tab passe à l'onglet suivant." },
        quiz: [
          { q: "Quelle est la différence entre Internet et le Web ?", o: ["Aucune", "Internet est le réseau, le Web est un service qui l'utilise", "Le Web est un navigateur", "Internet est un site"], a: 1, e: "Internet est l'infrastructure ; le Web est l'un de ses services." },
          { q: "Que signifie https au début d'une adresse ?", o: ["Site gratuit", "Connexion sécurisée", "Site en français", "Site rapide"], a: 1, e: "Le s de https signifie sécurisé (connexion chiffrée)." },
          { q: "Lequel est un navigateur ?", o: ["Excel", "Firefox", "Windows", "Gmail"], a: 1, e: "Firefox est un navigateur." }
        ]
      },
      {
        id: "net-2", title: "Rechercher efficacement et vérifier une source", duration: "20 min",
        content: `
<h2>Les moteurs de recherche</h2>
<p>Un moteur de recherche (Google, Bing, DuckDuckGo...) indexe des milliards de pages. Vous tapez des <strong>mots-clés</strong>, il propose une liste de résultats.</p>
<h2>Techniques efficaces</h2>
<ul>
<li>Utilisez des <strong>mots-clés précis</strong> plutôt qu'une phrase entière : <code>recette gâteau banane sans œuf</code>.</li>
<li>Mettez une expression exacte entre <strong>guillemets</strong> : <code>"apprendre Excel"</code>.</li>
<li>Excluez un mot avec le signe <code>-</code> : <code>jaguar -voiture</code>.</li>
<li>Limitez à un site : <code>site:wikipedia.org informatique</code>.</li>
<li>Utilisez les filtres (images, actualités, date).</li>
</ul>
<h2>Les publicités</h2>
<p>Les premiers résultats marqués « Annonce » ou « Sponsorisé » sont des publicités, pas forcément les meilleures réponses.</p>
<h2>Vérifier une information</h2>
<ol>
<li><strong>Qui</strong> publie ? (auteur, organisme, institution connue)</li>
<li><strong>Quand</strong> ? (date de publication, mise à jour)</li>
<li><strong>Comment</strong> ? (sources citées, faits vérifiables)</li>
<li><strong>Ailleurs</strong> ? (d'autres sources fiables disent-elles la même chose ?)</li>
<li>Méfiez-vous des titres choquants et des messages qui demandent de « partager d'urgence ».</li>
</ol>
<div class="callout"><strong>Règle d'or.</strong> Une information vue sur un seul site ou un seul message de réseau social n'est pas une preuve.</div>`,
        example: `<p>Vous lisez « Une nouvelle application vous rend riche en 24 h ». Qui l'écrit ? Aucune source, aucune date, promesse irréaliste : c'est un signal d'alerte.</p>`,
        exercise: { text: "Cherchez la signification de « informatique » en utilisant des guillemets, puis vérifiez la réponse sur deux sources différentes.", solution: "Tapez \"définition informatique\" et ouvrez deux sources sérieuses (dictionnaire, encyclopédie). Comparez les définitions." },
        quiz: [
          { q: "À quoi servent les guillemets dans une recherche ?", o: ["À chercher l'expression exacte", "À fermer le navigateur", "À afficher des images", "À traduire"], a: 0, e: "Les guillemets recherchent l'expression telle quelle." },
          { q: "Un résultat marqué « Annonce » est :", o: ["Une publicité", "Le meilleur résultat garanti", "Un virus", "Une définition"], a: 0, e: "C'est un contenu sponsorisé." },
          { q: "Quel est un bon réflexe pour vérifier une information ?", o: ["La partager vite", "Croiser plusieurs sources fiables", "Croire le titre", "Ignorer la date"], a: 1, e: "Croiser les sources est la base de la vérification." }
        ]
      }
    ]
  }]
},

{
  id: "email", category: "internet", icon: "✉️", title: "Création et gestion d'une adresse e-mail",
  level: "Débutant", access: "free", status: "ready", popular: false,
  description: "Créer une adresse e-mail, envoyer des messages, joindre des fichiers et rester prudent.",
  objectives: ["Comprendre une adresse e-mail", "Créer un compte e-mail sécurisé", "Envoyer et répondre à un message", "Joindre un fichier et organiser sa boîte"],
  chapters: [{
    title: "Chapitre 1 : Votre messagerie",
    lessons: [
      {
        id: "mail-1", title: "Créer et comprendre une adresse e-mail", duration: "15 min",
        content: `
<h2>Anatomie d'une adresse</h2>
<p><code>marie.dupont@exemple.com</code></p>
<ul><li><strong>marie.dupont</strong> : votre identifiant (nom d'utilisateur).</li><li><strong>@</strong> (arobase) : « chez ».</li><li><strong>exemple.com</strong> : le fournisseur de messagerie.</li></ul>
<h2>Créer une adresse</h2>
<p>Plusieurs fournisseurs proposent des messageries gratuites (Gmail, Outlook, Yahoo, Proton...). Les étapes sont proches :</p>
<ol>
<li>Allez sur le site officiel du fournisseur, en tapant vous-même l'adresse dans le navigateur.</li>
<li>Cliquez sur « Créer un compte ».</li>
<li>Renseignez prénom, nom, date de naissance, puis choisissez votre adresse.</li>
<li>Choisissez un <strong>mot de passe solide</strong> (voir le cours de cybersécurité).</li>
<li>Ajoutez, si proposé, une <strong>vérification en deux étapes</strong>.</li>
<li>Notez votre mot de passe en lieu sûr.</li>
</ol>
<h2>Choisir une adresse professionnelle</h2>
<p>Pour candidater, préférez une adresse simple et sérieuse : <code>prenom.nom@...</code> plutôt que <code>superstar2008@...</code>.</p>
<div class="callout"><strong>Important.</strong> Ne donnez jamais votre mot de passe par e-mail, par téléphone ou à un inconnu. Aucun service sérieux ne vous le demandera.</div>`,
        example: `<p>Pour un CV, <code>awa.diallo@exemple.com</code> est lisible et professionnelle.</p>`,
        exercise: { text: "Imaginez trois adresses e-mail professionnelles basées sur votre propre nom, et expliquez pourquoi elles sont adaptées.", solution: "Exemples : prenom.nom, p.nom, prenom-nom suivis du fournisseur. Elles sont courtes, sans surnom ni chiffres inutiles, et faciles à dicter." },
        quiz: [
          { q: "Que signifie le @ dans une adresse ?", o: ["« Chez »", "« Contre »", "« Sans »", "« Avant »"], a: 0, e: "@ se lit « arobase » ou « chez »." },
          { q: "À qui peut-on donner son mot de passe ?", o: ["Au support par e-mail", "À personne", "À un ami en ligne", "À un site de concours"], a: 1, e: "Un mot de passe est strictement personnel." },
          { q: "Quelle adresse est la plus professionnelle ?", o: ["bebe_du_quartier@...", "marie.dupont@...", "xX_gamer_Xx@...", "123456@..."], a: 1, e: "Prénom et nom : simple et sérieux." }
        ]
      },
      {
        id: "mail-2", title: "Écrire, envoyer et gérer ses messages", duration: "20 min",
        content: `
<h2>Les champs d'un message</h2>
<table><tr><th>Champ</th><th>Utilité</th></tr>
<tr><td>À</td><td>Le destinataire principal</td></tr>
<tr><td>Cc</td><td>Copie visible par tous</td></tr>
<tr><td>Cci</td><td>Copie cachée : les autres ne voient pas ces adresses</td></tr>
<tr><td>Objet</td><td>Le titre du message : court et précis</td></tr></table>
<h2>Structure d'un bon e-mail</h2>
<pre><code>Objet : Candidature - Assistante administrative

Bonjour Madame Martin,

Je vous écris pour vous proposer ma candidature au poste
d'assistante administrative. Vous trouverez mon CV en pièce jointe.

Je reste disponible pour un entretien.

Cordialement,
Marie Dupont</code></pre>
<h2>Joindre un fichier</h2>
<p>Cliquez sur l'icône <strong>trombone</strong>, choisissez le fichier. Vérifiez qu'il est bien joint avant d'envoyer. Préférez le PDF et pensez à la taille (en général limitée à 20-25 Mo).</p>
<h2>Gérer sa boîte</h2>
<ul><li><strong>Boîte de réception</strong> : messages reçus.</li><li><strong>Brouillons</strong> : messages non envoyés.</li><li><strong>Spam / indésirables</strong> : messages douteux.</li><li>Créez des <strong>dossiers ou libellés</strong>, archivez, supprimez ce qui est inutile.</li></ul>
<h2>Répondre ou répondre à tous ?</h2>
<p><strong>Répondre</strong> écrit à l'expéditeur seul. <strong>Répondre à tous</strong> écrit à tous les destinataires : à utiliser avec prudence.</p>
<div class="callout"><strong>Attention.</strong> Méfiez-vous du <em>phishing</em> : un faux message qui imite une banque ou un service pour voler vos informations. Ne cliquez pas sur un lien douteux.</div>`,
        example: `<p>Vous envoyez un devoir à un enseignant : objet « Devoir d'informatique - Marie Dupont », message poli en deux phrases, devoir en pièce jointe au format PDF.</p>`,
        exercise: { text: "Rédigez un e-mail à un enseignant pour demander un rendez-vous. Indiquez l'objet et le corps du message.", solution: "Objet : Demande de rendez-vous. Corps : formule de politesse, motif de la demande, proposition de date, formule de fin, signature avec nom." },
        quiz: [
          { q: "À quoi sert le champ Cci ?", o: ["Il cache les destinataires aux autres", "Il imprime", "Il supprime le message", "Il joint un fichier"], a: 0, e: "Cci = copie conforme invisible." },
          { q: "Que représente l'icône trombone ?", o: ["Supprimer", "Joindre un fichier", "Envoyer", "Répondre"], a: 1, e: "Le trombone ajoute une pièce jointe." },
          { q: "Que faire d'un message inattendu qui demande vos identifiants ?", o: ["Y répondre vite", "Cliquer sur le lien", "Ne pas répondre et le signaler comme phishing", "Le transférer à ses amis"], a: 2, e: "C'est probablement du phishing : ne cliquez pas, signalez et supprimez." }
        ]
      }
    ]
  }]
},

{
  id: "cybersecurite", category: "internet", icon: "🛡️", title: "Cybersécurité et sécurité numérique",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Protéger ses comptes, ses appareils et ses données : mots de passe, phishing, mises à jour.",
  objectives: ["Créer des mots de passe solides", "Reconnaître le phishing et les arnaques", "Protéger ses appareils", "Protéger sa vie privée"],
  chapters: [{
    title: "Chapitre 1 : Se protéger en ligne",
    lessons: [
      {
        id: "cyber-1", title: "Mots de passe et authentification", duration: "15 min",
        content: `
<h2>Pourquoi c'est important</h2>
<p>Votre mot de passe protège votre messagerie, vos réseaux sociaux, parfois votre argent. Un mot de passe faible est la première porte d'entrée des pirates.</p>
<h2>Un mot de passe solide</h2>
<ul>
<li>Au moins <strong>12 caractères</strong>.</li>
<li>Une <strong>phrase de passe</strong> est facile à retenir et difficile à deviner : <code>Mon-chat-mange-3-mangues-le-soir!</code></li>
<li><strong>Un mot de passe différent par compte important</strong>. Sinon, si un site est piraté, tous vos comptes le sont.</li>
<li>Évitez : <code>123456</code>, <code>motdepasse</code>, votre date de naissance, le prénom d'un proche.</li>
</ul>
<h2>Le gestionnaire de mots de passe</h2>
<p>Retenir des dizaines de mots de passe est impossible : un <strong>gestionnaire de mots de passe</strong> (il en existe de gratuits et fiables) les mémorise pour vous. Vous ne retenez qu'un seul mot de passe maître, très solide.</p>
<h2>La double authentification (2FA)</h2>
<p>En plus du mot de passe, le service demande un <strong>second élément</strong> : un code reçu sur votre téléphone ou généré par une application. Même si quelqu'un vole votre mot de passe, il ne peut pas entrer. Activez-la d'abord sur votre messagerie.</p>
<div class="callout"><strong>À faire aujourd'hui.</strong> Changez le mot de passe de votre e-mail si vous l'utilisez ailleurs, puis activez la double authentification.</div>`,
        example: `<p>Phrase : « J'ai 3 frères et je mange 2 mangues ! » devient <code>J'ai3freresEtJeMange2Mangues!</code> : longue, mémorisable et solide.</p>`,
        exercise: { text: "Inventez une phrase de passe de plus de 12 caractères, avec majuscule, chiffre et symbole, sans utiliser d'information personnelle évidente. Ne l'utilisez pas réellement si vous l'avez écrite ici.", solution: "Exemple de méthode : mélanger 4 mots sans lien, un chiffre et un symbole, comme « Pirogue-Lune-7-Cartable-vert ! »." },
        quiz: [
          { q: "Quelle est la meilleure longueur minimale conseillée ?", o: ["4 caractères", "6 caractères", "12 caractères ou plus", "Peu importe"], a: 2, e: "Plus un mot de passe est long, plus il est difficile à deviner." },
          { q: "Pourquoi éviter le même mot de passe partout ?", o: ["C'est plus long à taper", "Si un site est piraté, tous vos comptes sont exposés", "Les sites l'interdisent", "Aucune raison"], a: 1, e: "Les pirates testent les mots de passe volés sur d'autres services." },
          { q: "La double authentification ajoute :", o: ["Un deuxième élément de preuve d'identité", "Une publicité", "Un virus", "Un second écran"], a: 0, e: "Elle exige par exemple un code en plus du mot de passe." }
        ]
      },
      {
        id: "cyber-2", title: "Phishing, arnaques et logiciels malveillants", duration: "20 min",
        content: `
<h2>Le phishing (hameçonnage)</h2>
<p>Un fraudeur envoie un message qui imite une banque, un opérateur, une administration ou un réseau social pour vous faire <strong>cliquer sur un faux lien</strong> et saisir vos identifiants.</p>
<h2>Les signes d'alerte</h2>
<ul>
<li><strong>Urgence</strong> : « Votre compte sera bloqué dans 24 h ».</li>
<li><strong>Adresse suspecte</strong> de l'expéditeur ou lien qui ne ressemble pas au site officiel.</li>
<li><strong>Fautes</strong> ou formulations étranges.</li>
<li>Demande d'<strong>informations confidentielles</strong> (mot de passe, code reçu par SMS, coordonnées bancaires).</li>
<li>Offre trop belle : gain inattendu, héritage, cadeau.</li>
</ul>
<h2>Que faire ?</h2>
<ol><li>Ne cliquez pas et ne répondez pas.</li><li>Pour vérifier, allez sur le site officiel en tapant vous-même l'adresse, ou appelez le numéro officiel.</li><li>Signalez le message et supprimez-le.</li></ol>
<h2>Les logiciels malveillants</h2>
<table><tr><th>Type</th><th>Effet</th></tr>
<tr><td>Virus</td><td>Se copie et abîme des fichiers</td></tr>
<tr><td>Cheval de Troie</td><td>Se cache dans un faux programme utile</td></tr>
<tr><td>Rançongiciel</td><td>Bloque vos fichiers et exige de l'argent</td></tr>
<tr><td>Logiciel espion</td><td>Surveille ce que vous faites</td></tr></table>
<h2>Se protéger</h2>
<ul><li>Installez les mises à jour du système et des applications.</li><li>Téléchargez uniquement depuis les sites ou boutiques officiels.</li><li>Gardez un antivirus actif (Windows en inclut un gratuit).</li><li>Faites des sauvegardes régulières.</li><li>Ne branchez pas une clé USB inconnue.</li></ul>
<div class="callout"><strong>Règle d'or.</strong> Aucune banque sérieuse ne vous demande votre code secret par message ou par téléphone.</div>`,
        example: `<p>SMS : « Colis en attente, payez 1,99 € ici : lien-bizarre ». Pas de numéro de suivi, lien inconnu, urgence : c'est du phishing. Supprimez-le.</p>`,
        exercise: { text: "Notez trois signes qui permettent de reconnaître un faux message de banque.", solution: "Par exemple : ton d'urgence, lien vers une adresse différente du site officiel, demande de vos identifiants ou de votre code confidentiel, fautes de langage." },
        quiz: [
          { q: "Le phishing consiste à :", o: ["Améliorer sa connexion", "Tromper quelqu'un pour voler ses informations", "Sauvegarder ses fichiers", "Installer Windows"], a: 1, e: "L'hameçonnage cherche à vous faire donner vos identifiants." },
          { q: "Que faire d'un message de « banque » qui vous presse de cliquer ?", o: ["Cliquer vite", "Taper vous-même l'adresse officielle ou appeler la banque", "Envoyer votre mot de passe", "Le partager"], a: 1, e: "Vérifiez toujours par un canal officiel." },
          { q: "Un rançongiciel :", o: ["Bloque vos fichiers pour demander de l'argent", "Accélère l'ordinateur", "Supprime les publicités", "Améliore l'écran"], a: 0, e: "C'est pourquoi les sauvegardes sont essentielles." },
          { q: "Pourquoi faire les mises à jour ?", o: ["Elles corrigent des failles de sécurité", "Elles consomment des données pour rien", "Elles changent la couleur", "Elles sont facultatives et inutiles"], a: 0, e: "Les mises à jour comblent des failles utilisées par les pirates." }
        ]
      }
    ]
  }]
},

{
  id: "intelligence-artificielle", category: "internet", icon: "🤖", title: "Intelligence artificielle",
  level: "Débutant", access: "free", status: "ready", popular: true,
  description: "Comprendre ce qu'est l'IA, ses usages, ses limites et comment l'utiliser de façon responsable.",
  objectives: ["Définir l'intelligence artificielle", "Comprendre comment une IA apprend", "Écrire une bonne consigne (prompt)", "Utiliser l'IA de manière critique et responsable"],
  chapters: [{
    title: "Chapitre 1 : Comprendre l'IA",
    lessons: [
      {
        id: "ia-1", title: "Qu'est-ce que l'intelligence artificielle ?", duration: "15 min",
        content: `
<h2>Définition</h2>
<p>L'<strong>intelligence artificielle (IA)</strong> regroupe des techniques qui permettent à des machines d'effectuer des tâches qui demandent habituellement de l'intelligence humaine : reconnaître une image, comprendre une phrase, traduire, recommander un film.</p>
<h2>Comment une IA apprend-elle ?</h2>
<p>Au lieu de suivre des règles écrites une par une, une IA moderne <strong>apprend à partir d'exemples</strong> (c'est l'<em>apprentissage automatique</em>). On lui montre beaucoup de données, elle repère des régularités, puis peut faire des prédictions sur de nouvelles données.</p>
<h2>Des exemples du quotidien</h2>
<ul>
<li>Le déverrouillage du téléphone par le visage.</li>
<li>La traduction automatique.</li>
<li>Les suggestions de vidéos ou de musique.</li>
<li>Les assistants conversationnels, capables de rédiger du texte.</li>
<li>Le filtre anti-spam de votre messagerie.</li>
</ul>
<h2>Les limites de l'IA</h2>
<ul>
<li>Elle peut se <strong>tromper</strong> et présenter une erreur avec beaucoup d'assurance.</li>
<li>Elle reflète les <strong>biais</strong> présents dans ses données d'apprentissage.</li>
<li>Elle ne comprend pas le monde comme un humain et n'a pas de conscience.</li>
<li>Elle dépend de la qualité des données et des consignes.</li>
</ul>
<div class="callout"><strong>À retenir.</strong> L'IA est un outil puissant, pas une source de vérité. Vérifiez toujours les informations importantes.</div>`,
        example: `<p>Le filtre anti-spam a vu des millions de messages marqués « spam » ou « normal ». Il en a tiré des indices (mots, liens suspects) pour classer les nouveaux messages.</p>`,
        exercise: { text: "Citez trois utilisations de l'IA que vous croisez dans votre vie quotidienne et une limite possible pour l'une d'elles.", solution: "Exemples : traduction (peut mal traduire une expression), recommandations (vous enferme dans les mêmes goûts), reconnaissance vocale (comprend mal certains accents)." },
        quiz: [
          { q: "Une IA moderne apprend principalement :", o: ["En lisant un mode d'emploi", "À partir d'exemples (données)", "Par magie", "En dormant"], a: 1, e: "L'apprentissage automatique repose sur des données d'exemples." },
          { q: "Peut-on toujours faire confiance à une réponse d'IA ?", o: ["Oui, elle ne se trompe jamais", "Non, il faut vérifier les informations importantes", "Oui si elle est polie", "Non, il ne faut jamais l'utiliser"], a: 1, e: "L'IA peut produire des erreurs convaincantes." },
          { q: "Un biais de l'IA vient souvent :", o: ["Des données utilisées pour l'entraîner", "De la couleur de l'écran", "De la taille du clavier", "De la vitesse d'Internet"], a: 0, e: "Si les données sont déséquilibrées, les résultats le sont aussi." }
        ]
      },
      {
        id: "ia-2", title: "Bien utiliser l'IA : consignes et responsabilité", duration: "20 min",
        content: `
<h2>Écrire une bonne consigne (prompt)</h2>
<p>Un assistant IA répond mieux à une demande claire. Formule utile : <strong>Rôle + Tâche + Contexte + Format</strong>.</p>
<table><tr><th>Élément</th><th>Exemple</th></tr>
<tr><td>Rôle</td><td>« Tu es un professeur d'informatique patient. »</td></tr>
<tr><td>Tâche</td><td>« Explique ce qu'est une variable. »</td></tr>
<tr><td>Contexte</td><td>« Je suis débutante et je n'ai jamais programmé. »</td></tr>
<tr><td>Format</td><td>« Réponds en 5 phrases avec un exemple. »</td></tr></table>
<p>Mauvaise consigne : « Parle-moi de variables ». Bonne consigne : celle qui combine les quatre éléments ci-dessus.</p>
<h2>Itérer</h2>
<p>Si la réponse ne convient pas, précisez : « Plus simple », « Ajoute un exemple », « Résume en 3 points ».</p>
<h2>Usage responsable</h2>
<ul>
<li><strong>Vérifiez</strong> les faits, chiffres, dates et sources.</li>
<li><strong>Ne saisissez pas</strong> de données personnelles ou confidentielles (mots de passe, coordonnées bancaires, secrets professionnels).</li>
<li><strong>Soyez honnête</strong> : respectez les règles de votre école ou de votre employeur sur l'usage de l'IA et indiquez-le quand c'est demandé.</li>
<li><strong>Apprenez</strong> : utilisez l'IA pour comprendre, pas pour éviter de réfléchir.</li>
<li>Ne vous en servez pas pour tromper ou nuire à quelqu'un.</li>
</ul>
<div class="callout"><strong>Bon réflexe.</strong> Demandez à l'IA d'expliquer son raisonnement, puis contrôlez-le avec une source fiable.</div>`,
        example: `<p>Consigne efficace : « Tu es un enseignant. J'ai 16 ans et je débute en Excel. Explique la fonction SOMME en 4 phrases avec un exemple. »</p>`,
        exercise: { text: "Améliorez cette consigne : « Explique-moi Internet ». Ajoutez rôle, contexte et format.", solution: "Exemple : « Tu es un enseignant patient. Je suis débutant. Explique la différence entre Internet et le Web en 6 phrases, avec une comparaison simple. »" },
        quiz: [
          { q: "Que doit contenir une bonne consigne ?", o: ["Un maximum de mots au hasard", "Une tâche claire, un contexte et un format de réponse", "Uniquement des majuscules", "Rien de précis"], a: 1, e: "Plus la demande est précise, plus la réponse est utile." },
          { q: "Que ne faut-il pas saisir dans un assistant IA en ligne ?", o: ["Une question de cours", "Un mot de passe ou des données bancaires", "Un texte à reformuler sans donnée personnelle", "Une demande de résumé d'un texte public"], a: 1, e: "Les informations confidentielles ne doivent pas être partagées." },
          { q: "Que faire d'un chiffre donné par l'IA pour un travail important ?", o: ["Le copier sans vérifier", "Le vérifier avec une source fiable", "Le supprimer toujours", "Le garder secret"], a: 1, e: "Toute information importante doit être contrôlée." }
        ]
      }
    ]
  }]
},

{
  id: "outils-numeriques-pro", category: "internet", icon: "🧰", title: "Outils numériques professionnels",
  level: "Intermédiaire", access: "free", status: "soon", popular: false,
  description: "Travail collaboratif, visioconférence, stockage en ligne, gestion de projet. Leçons en cours de rédaction.",
  objectives: ["Collaborer sur des documents en ligne", "Organiser des réunions à distance", "Stocker et partager des fichiers", "Gérer un petit projet avec des outils gratuits"],
  chapters: []
}

);
