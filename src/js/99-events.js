/* ---------- events ---------- */
document.addEventListener('click',function(ev){
  var ws=ev.target.closest('.w');if(ws){showPop(ws);return}
  if(!ev.target.closest('.pop'))hidePop();
  var b=ev.target.closest('[data-tab],[data-act]');if(!b)return;
  if(b.dataset.tab){go(b.dataset.tab);return}
  var a=b.dataset.act,L=LG();
  if(a==='say'){var e=E[+b.dataset.i],T2=e[L.t],k=kwList(T2);speak(strip(T2),langOf(L.t))}
  else if(a==='sayt'){speak(b.dataset.s,b.dataset.l||langOf(L.t))}
  else if(a==='star'){var e2=E[+b.dataset.i];if(ST.saved[e2.id])delete ST.saved[e2.id];else ST.saved[e2.id]=1;save();b.setAttribute('aria-pressed',!!ST.saved[e2.id]);if(PH.saved&&tab==='phrases')paintList()}
  else if(a==='pt'){PH.topic=+b.dataset.v;PH.page=1;paintChips();paintList()}
  else if(a==='dl'){DI.ch=b.dataset.v;DI.page=1;paintDChips();paintDict()}
  else if(a==='dmore'){DI.page++;paintDict()}
  else if(a==='pw'){MX.w=+b.dataset.i;MX.alt=-1;MX.none=false;paintWords();paintFrames()}
  else if(a==='alt'){MX.alt=+b.dataset.i;paintFrames()}
  else if(a==='hsyn'){showPopHtml(b,'<div class="pt">'+esc(b.dataset.e)+'</div><button type="button" class="ib sm" data-act="sayt" data-l="en-GB" data-s="'+esc(b.dataset.e)+'" aria-label="Hallgasd meg">'+ICON.say+'</button>')}
  else if(extraAct(a,b)){}
  else if(learnAct(a,b)){}
});
document.addEventListener('input',function(ev){
  var t=ev.target;
  if(t.id==='q'){PH.q=t.value;PH.page=1;paintList()}
  else if(t.id==='dq'){DI.q=t.value;DI.page=1;paintDict()}
  else if(t.id==='mq'){MX.q=t.value;var rw=rankWords();var none=!!MX.q.trim()&&!rw.length;if(none!==!!MX.none||(rw.length&&rw[0].i!==MX.w&&MX.q.trim())){MX.none=none;if(!none&&MX.q.trim()){MX.w=rw[0].i;MX.alt=-1}paintFrames()}paintWords()}
});
document.addEventListener('change',function(ev){
  var t=ev.target;
  if(t.id==='kw'){ST.kw=t.checked;save();paintList()}
  else if(t.id==='sv'){PH.saved=t.checked;PH.page=1;paintList()}
  else if(t.id==='kind'){PH.kind=t.value;PH.page=1;paintList()}
  else if(t.id==='dk'){DI.kind=t.value;DI.ch='';DI.page=1;paintDChips();paintDict()}
  else if(t.id==='lvl'){PH.lvl=+t.value;PH.page=1;paintList()}
  else if(t.id==='dhide'){DS.hide=t.checked;DS.open={};paintDialog()}
  else if(t.id==='mt'){MX.t=+t.value;var rw2=rankWords();if(rw2.length&&!rw2.some(function(e){return e.i===MX.w})){MX.w=rw2[0].i;MX.alt=-1;MX.none=false;paintFrames()}paintWords()}
});
document.addEventListener('click',function(ev){if(ev.target.id==='more'){PH.page++;paintList()}});
window.addEventListener('hashchange',function(){SS=null;hidePop();render()});
window.addEventListener('scroll',hidePop,{passive:true});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){hidePop();closeShow()}});
try{if(window.speechSynthesis)speechSynthesis.getVoices()}catch(e){}
window.__zs={qmatch:qmatch,qTokens:qTokens,hayOf:hayOf,numWords:numWords,timeWords:timeWords,pronEn:pronEn,gradeOrder:gradeOrder,rawOf:rawOf,framesFor:framesFor,wcls:wcls,FR:FR,NOUNS:NOUNS,SYN:SYN,lookup:lookup,respell:respell,E:E,UNITS:UNITS,getSS:function(){return SS},boxOf:boxOf,learnAct:learnAct};
render();
try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}
