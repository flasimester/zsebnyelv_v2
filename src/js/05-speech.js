/* ---------- speech ---------- */
function speak(text,lang){
  try{
    var t2=String(text).replace(/\s*\([^)]*\)/g,' ').replace(/\s*\/\s*/g,', ').replace(/\s+/g,' ').trim();
    var u=new SpeechSynthesisUtterance(t2||text);u.lang=lang;u.rate=.85;window.__lastSpoken=u.text;
    var vs=speechSynthesis.getVoices(),pre=lang.slice(0,2).toLowerCase();
    for(var i=0;i<vs.length;i++){if(vs[i].lang.toLowerCase().indexOf(pre)===0){u.voice=vs[i];break}}
    speechSynthesis.cancel();speechSynthesis.speak(u);
  }catch(e){}
}
var langOf=function(k){return k==='hu'?'hu-HU':'en-GB'};

var ICON={say:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  show:'<svg viewBox="0 0 24 24"><path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/><rect x="8" y="9" width="8" height="6" rx="1"/></svg>',
  star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'};

