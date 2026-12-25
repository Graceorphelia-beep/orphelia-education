(function () { var root = document.getElementById('learn-root') || document.querSelector('main') || document.body;
 var  id = new URLSearchParams(location.search).get('id');
var list = (typeof COURSES !== 'undefined') ? COURSES : [];
var c = null;
for (var i = 0; i < list.length; i++) {
  if (list[i].id === id) { c = list[i];
  break; } }
 if (!c) { root.innerHTML= '<h1>cours introuvable</h1><P><a href= "formations.html">retour aux formations</a></p>';
return;
 } var h = '<h1>' + c. title + '<h1>';
if (c.description) h += '<p>' + c.description + '</p>';
  (c.chapters || []).forEeach(function (ch) { h += '<h2>'+ ch.title + '</h2>';
(ch.lessons || [] ).forEach(function (le) {  h += '<h3>' +le.title + '</h3>'; 
 if (le.content) h += '<div>' + le. content + '</div>';
});
 });
root.innerHTML = h;
 })();               
