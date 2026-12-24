var s = document.getElementById("stats");
if (s)  s.innerHTML = COURSES.length+ "formations";
var p = document.getElementById("popular");
 if (p) for (var i = 0; i < COURSES. length; i++)
if (COURSES [i].popular) p.innerHTML += "<div class=card><h3>" + COURSES [i].title + "</h3></div>";
var c = document. getElementById("cats");
if (c) c.innerHTML = "<a class=card href=formations.html?cat=general><h3>Général</h3></a>";
if (c) c.innerHTML += "<a class='card' href='formations.html?cat=bureautique'><h3>Bureautique</h3></a>";
if (c) c.innerHTML += "<a class=card href=formations.html?cat=programmation><h3>Programmation</h3></a>";
if (c) c.innerHTML += "<a class=card href=formations.html?cat=internet><h3>Internet</h3></a>";
var l = document. getElementById("course-list");
if(l) l.innerHTML = "";
var q = new URLSearchParams(location.search).get("cat");
for(var i =0; i <COURSES. length; i++){
if(l && (!q || COURSES[i]. category == q)) l.innerHTML += "<a class='card' href='cours.html?id="+COURSES[i].id+"'><h3>"+COURSES[i].title+"</h3></a>";}}             
