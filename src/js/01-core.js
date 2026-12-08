var D=JSON.parse(document.getElementById('data').textContent);
var T=D.topics,E=D.e;
var SYN=JSON.parse(document.getElementById('syn').textContent);
E.forEach(function(e,i){e.i=i;e.id=e.k+e.en;});
var $=function(s,r){return (r||document).querySelector(s)};
var esc=function(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var strip=function(s){return s.replace(/\*/g,'')};
var hl=function(s){return esc(s).replace(/\*(.+?)\*/g,'<b class="kw">$1</b>')};
var kwList=function(s){var m=[],r=/\*(.+?)\*/g,x;while((x=r.exec(s)))m.push(x[1]);return m.length?m:null};
var norm=function(s){return strip(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')};
var synQ={};
var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
var shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};

