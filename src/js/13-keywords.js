/* ---------- English keywords for phrases (aligned from the Hungarian keywords) ---------- */
var STOP={};'the a an is are am be do does did you your i me my we our it its this that to of in on at for with from and or but can could would will shall may please there here have has had not no yes so if as by what some any much many very just also too i\'m i\'d i\'ll it\'s don\'t doesn\'t can\'t what\'s where\'s there\'s you\'re we\'re let\'s'.split(' ').forEach(function(w){STOP[w]=1});
function stemW(w){w=w.toLowerCase().replace(/’/g,"'");if(w.length>4){if(/ies$/.test(w))return w.slice(0,-3)+'y';if(/(ing|ed)$/.test(w))return w.replace(/(ing|ed)$/,'');if(/es$/.test(w))return w.slice(0,-2)}if(w.length>3&&/s$/.test(w))return w.slice(0,-1);return w}
function markEn(e){
  var txt=e.en,toks=[],r=/[A-Za-z][A-Za-z'’-]*/g,m;
  while((m=r.exec(txt))){var pre=txt.slice(0,m.index);toks.push({w:m[0],off:m.index,stop:!!STOP[m[0].toLowerCase()]||(pre.lastIndexOf('(')>pre.lastIndexOf(')'))})}
  var cand={};
  var hk=kwList(e.hu);
  if(hk)hk.forEach(function(k){(k.match(/[\p{L}]+/gu)||[]).forEach(function(w){
    var res=lookup(w,'hu');if(!res)return;
    res.items.forEach(function(it){it.replace(/\([^)]*\)/g,' ').split(/[^A-Za-z'’-]+/).forEach(function(t){if(t&&!STOP[t.toLowerCase()]&&t.length>1)cand[stemW(t)]=1})})})});
  var pick={};
  toks.forEach(function(t,i){if(!t.stop&&cand[stemW(t.w)])pick[i]=1});
  if(/\blike\?$/.test(txt)&&toks.length>1&&toks[toks.length-1].w.toLowerCase()==='like')delete pick[toks.length-1];
  if(!Object.keys(pick).length){
    var c=toks.map(function(t,i){return {i:i,l:t.w.length,s:t.stop}}).filter(function(x){return !x.s&&x.l>=3&&!(x.i===toks.length-1&&/\blike\?$/.test(txt))}).sort(function(a,b){return b.l-a.l}).slice(0,2);
    c.forEach(function(x){pick[x.i]=1});
  }
  var out='',last=0;
  toks.forEach(function(t,i){if(pick[i]){out+=txt.slice(last,t.off)+'*'+t.w+'*';last=t.off+t.w.length}});
  return out+txt.slice(last);
}
var KWFIX={'Please':'*Please*','Yes':'*Yes*','No':'*No*','OK':'*OK*','Yes, please':'*Yes*, *please*',"Let's go":"Let's *go*","I'll have this":"I'll *have* *this*"};
E.forEach(function(e){if(e.k==='P'&&e.en.indexOf('*')<0)e.en=KWFIX[e.en]||markEn(e)});

var pop=null;
function hidePop(){if(pop){pop.remove();pop=null}}
function showPop(span){
  hidePop();
  var lang=span.dataset.l,w=span.textContent,r=span.dataset.g?{items:[span.dataset.g]}:lookup(w,lang);
  var h='<div class="pt">'+(r?r.items.map(esc).join(' · '):'—')+'</div>';
  if(!r)h+='<div class="pn">Ehhez a szóhoz nincs fordítás a szótárban.</div>';
  h+='<button type="button" class="ib sm" data-act="sayt" data-l="'+langOf(lang)+'" data-s="'+esc(w)+'" aria-label="Hallgasd meg">'+ICON.say+'</button>';
  pop=document.createElement('div');pop.className='pop';pop.setAttribute('role','dialog');pop.innerHTML=h;
  document.body.appendChild(pop);
  var rc=span.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight,vw=document.documentElement.clientWidth,vh=window.innerHeight;
  var left=Math.max(8,Math.min(rc.left+rc.width/2-pw/2,vw-pw-8)),top=rc.top-ph-6;
  if(top<8)top=rc.bottom+6;
  if(top+ph>vh-8)top=Math.max(8,vh-ph-8);
  pop.style.left=left+'px';pop.style.top=top+'px';
}
function wrapW(txt,lang){
  return txt.split(/([\p{L}][\p{L}'’]*)/u).map(function(p,i){return i%2?'<span class="w" data-l="'+lang+'">'+esc(p)+'</span>':esc(p)}).join('');
}
function hlw(s,lang){
  return s.split('*').map(function(seg,i){var h=wrapW(seg,lang);return i%2?'<b class="kw">'+h+'</b>':h}).join('');
}

