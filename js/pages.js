var s = document.getElementById("stats");
if (s)  s.innerHTML = COURSES.length+ ' formations';
var p = document.getElementById("popular");
 if (p) for (var i = 0; i < COURSES. length; i++)
if (COURSES [i].popular) p.innerHTML += '<div class=card><h3>' + COURSES [i].title + '</h3></div>';
