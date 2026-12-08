/* ---------- learn ---------- */
var DAYS=[0,1,2,4,8,16,32];
var LVN=['Alapszint','Mindennapi','Magabiztos'];
var LVD=['Szavak és mondatok, amik nélkül nem utazhatsz','Mindennapok: étel, közlekedés, szállás, vásárlás','Részletek, társalgás és extra szókincs'];
var CAN_SPEAK=!!window.speechSynthesis;
var UNITS=[];
/* Course units: every unit has at least 10 items. Per topic the items are grouped by level;
   a group smaller than 10 is merged into the nearest other level of the same topic. */
(function(){
  var byLvl=[];
  for(var t=0;t<T.length;t++){
    var groups={};
    E.forEach(function(e){if(e.t===t)(groups[e.l]=groups[e.l]||[]).push(e)});
    var lv=Object.keys(groups).map(Number).sort();
    while(lv.length>1){
      var small=lv.filter(function(l){return groups[l].length<10}).sort(function(a,b){return groups[a].length-groups[b].length})[0];
      if(small===undefined)break;
      var others=lv.filter(function(l){return l!==small});
      var target=others.sort(function(a,b){return Math.abs(a-small)-Math.abs(b-small)||a-b})[0];
      groups[target]=groups[target].concat(groups[small]);delete groups[small];
      lv=lv.filter(function(l){return l!==small});
    }
    lv.forEach(function(l){byLvl.push({l:l,t:t,items:groups[l]})});
  }
  byLvl.sort(function(a,b){return a.l-b.l||a.t-b.t});
  byLvl.forEach(function(g){
    var n=g.items.length,k=Math.max(1,Math.floor(n/10)),base=Math.floor(n/k),extra=n%k,chunks=[],pos=0;
    for(var i=0;i<k;i++){var sz=base+(i<extra?1:0);chunks.push(g.items.slice(pos,pos+sz));pos+=sz}
    chunks.forEach(function(c,i){UNITS.push({key:g.l+'-'+g.t+'-'+i,lvl:g.l,t:g.t,n:i,many:chunks.length>1,items:c})});
  });
})();
var SS=null;
var LN={view:'home',t:0,l:1};
function P(){var p=ST.prog[ST.dir];if(!p.stat)p.stat={};return p}
function boxOf(e){return P().box[e.id]||[0,0]}
function statOf(e){return P().stat[e.id]||[0,0]}
function isKnown(e){return boxOf(e)[0]>=3}
function dstr(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function todayStr(){return dstr(new Date())}
function yesterdayStr(){var d=new Date();d.setDate(d.getDate()-1);return dstr(d)}
function dayState(){var L=ST.learn;if(!L.today||L.today.d!==todayStr())L.today={d:todayStr(),ids:{}};return L.today}
function goalDone(){return Object.keys(dayState().ids).length}
function streakNow(){var L=ST.learn;return (L.last===todayStr()||L.last===yesterdayStr())?L.streak:0}
function bumpStreak(){var L=ST.learn,t=todayStr();if(L.last===t)return;L.streak=(L.last===yesterdayStr())?L.streak+1:1;L.last=t}
var HUMON=['Január','Február','Március','Április','Május','Június','Július','Augusztus','Szeptember','Október','November','December'];
function daysMap(){
  var L=ST.learn;
  if(!L.days){L.days={};if(L.last&&L.streak){var p=L.last.split('-'),d=new Date(+p[0],+p[1]-1,+p[2]);for(var i=0;i<L.streak;i++){L.days[dstr(d)]=999;d.setDate(d.getDate()-1)}}}
  return L.days;
}
function markDay(){var L=ST.learn,m=daysMap(),t=todayStr();m[t]=Math.max(m[t]||0,goalDone(),1)}
function calHtml(){
  var L=ST.learn,m=daysMap(),now=new Date(),y=now.getFullYear(),mo=now.getMonth(),n=new Date(y,mo+1,0).getDate(),off=(new Date(y,mo,1).getDay()+6)%7,t=todayStr(),cnt=0,h='';
  ['H','K','Sz','Cs','P','Sz','V'].forEach(function(x){h+='<i class="cw">'+x+'</i>'});
  for(var i=0;i<off;i++)h+='<i class="cd e"></i>';
  for(var d=1;d<=n;d++){
    var k=y+'-'+String(mo+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),c=m[k]||0,cls='cd';
    if(c){cnt++;cls+=c>=L.goal?' full':' part'}
    if(k===t)cls+=' today';else if(k>t)cls+=' fut';
    h+='<i class="'+cls+'" title="'+HUMON[mo]+' '+d+'">'+d+'</i>';
  }
  var strip='',dd=new Date();dd.setDate(dd.getDate()-13);
  for(var q=0;q<14;q++){var kk=dstr(dd),cc=m[kk]||0;strip+='<i class="cd'+(cc?(cc>=L.goal?' full':' part'):'')+(kk===t?' today':'')+'"></i>';dd.setDate(dd.getDate()+1)}
  return '<details class="cal"><summary class="calh"><b>'+HUMON[mo]+'</b><span class="cstrip" aria-hidden="true">'+strip+'</span><span class="prog">'+cnt+' nap</span></summary><div class="calg" role="img" aria-label="'+HUMON[mo]+': '+cnt+' nap gyakorlással">'+h+'</div><div class="callg"><span><i class="cd full"></i> napi cél kész</span><span><i class="cd part"></i> gyakoroltál</span></div></details>';
}
function dueItems(){var now=Date.now();return E.filter(function(e){var b=P().box[e.id];return b&&b[1]<=now}).sort(function(a,b){return P().box[a.id][1]-P().box[b.id][1]})}
function hardItems(){return E.filter(function(e){return statOf(e)[1]>0&&boxOf(e)[0]<=2}).sort(function(a,b){return statOf(b)[1]-statOf(a)[1]})}
function lvFrac(l){var us=UNITS.filter(function(x){return x.lvl===l});var d=us.filter(function(x){return P().done[x.key]!==undefined}).length;return us.length?d/us.length:0}
function unlocked(l){return l===1||lvFrac(l-1)>=0.4||!!(ST.learn.ul&&ST.learn.ul[l])}
function nextUnit(){for(var i=0;i<UNITS.length;i++){var x=UNITS[i];if(unlocked(x.lvl)&&P().done[x.key]===undefined)return x}return null}
function unitTitle(u){return T[u.t].hu+(u.many?' '+(u.n+1):'')}
function previewWords(u){return u.items.slice(0,3).map(function(e){return clean(strip(e.en))}).join(', ')+'…'}

/* ----- home ----- */
function ringSvg(done,goal){
  var C=2*Math.PI*30,pct=Math.min(1,done/goal);
  return '<svg viewBox="0 0 76 76" class="ring" role="img" aria-label="Napi cél: '+done+' / '+goal+'"><circle cx="38" cy="38" r="30" fill="none" stroke="var(--card2)" stroke-width="8"/><circle cx="38" cy="38" r="30" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-pct)).toFixed(1)+'" transform="rotate(-90 38 38)"/><text x="38" y="43" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">'+done+'/'+goal+'</text></svg>';
}
function pmode(){var m=ST.learn.pm;return (m==='hear'||m==='mix')&&CAN_SPEAK?m:'build'}
function viewLearn(){
  document.body.classList.toggle('insess',!!SS);
  if(SS){viewSession();return}
  if(LN.view==='backup'){viewBackup();return}
  if(LN.view==='topic'){viewTopic();return}
  var L=ST.learn,known=E.filter(isKnown).length,due=dueItems().length,hard=hardItems().length,nx=nextUnit(),done=goalDone();
  var h='<h2>Tanulás</h2><p class="lead">Rövid leckék és többféle feladat. A szavak akkor számítanak megtanultnak, ha több napon át is helyesen tudod őket.</p>'+
   '<div class="dash">'+ringSvg(done,L.goal)+'<div class="dstats"><div><b>'+streakNow()+'</b><span>napos széria</span></div><div><b>'+L.xp+'</b><span>pont</span></div><div><b>'+known+'</b><span>megtanult tétel</span></div></div></div>'+
   calHtml()+
   '<div class="cta">'+
    '<section class="prac big"><h3>Gyakorlás</h3><div class="prog">Miből gyakoroljunk?</div><div class="row goalrow">'+[['unl','Feloldott szintek'],['all','Összes tétel']].map(function(m){return '<button type="button" class="chip" data-act="ps" data-m="'+m[0]+'" aria-pressed="'+((L.ps==='all')===(m[0]==='all'))+'">'+m[1]+'</button>'}).join('')+'</div><div class="prog">Mód</div><div class="row goalrow">'+[['build','Mondatépítés'],['hear','Hallgatás'],['mix','Vegyes']].filter(function(m){return CAN_SPEAK||m[0]==='build'}).map(function(m){return '<button type="button" class="chip" data-act="pm" data-m="'+m[0]+'" aria-pressed="'+(pmode()===m[0])+'">'+m[1]+'</button>'}).join('')+'</div>'+
    '<button type="button" class="btn big alt" data-act="prac"><small>'+(pmode()==='build'?'Rakd össze a mondatokat · 8 mondat':(pmode()==='hear'?'Hallás után · 10 mondat':'Építés és hallgatás vegyesen · 10 mondat'))+' · '+(L.ps==='all'?'összes tételből':'feloldottakból')+'</small>Gyakorlás indítása</button></section></div>'+
   '<h3 style="margin-top:20px">Kurzus</h3>';
  for(var l=1;l<=3;l++){
    var open=unlocked(l),fr=lvFrac(l);
    h+='<section class="lvl'+(open?'':' locked')+'"><div class="lvlh"><h3>'+l+'. szint · '+LVN[l-1]+'</h3><span class="prog">'+Math.round(fr*100)+'%</span></div><div class="prog">'+LVD[l-1]+'</div><div class="bar2"><i style="width:'+Math.round(fr*100)+'%"></i></div>';
    if(!open){h+='<div class="prog">Teljesítsd az előző szint 40%-át, vagy nyisd meg most.</div><div class="row" style="margin-top:8px"><button type="button" class="btn sec" data-act="ulv" data-l="'+l+'">Szint megnyitása</button></div>'}
    else{
      h+='<div class="tgrid">';
      T.forEach(function(tp,t){
        var us=UNITS.filter(function(u){return u.lvl===l&&u.t===t});if(!us.length)return;
        var dn=us.filter(function(u){return P().done[u.key]!==undefined}).length;
        h+='<button type="button" class="tcard'+(dn===us.length?' fin':'')+'" data-act="topic" data-t="'+t+'" data-l="'+l+'"><b>'+esc(tp.hu)+'</b><span class="prog">'+dn+' / '+us.length+' egység</span><div class="bar2"><i style="width:'+Math.round(100*dn/us.length)+'%"></i></div></button>';
      });
      h+='</div>';
    }
    h+='</section>';
  }
  h+='<div class="row" style="margin-top:22px"><button type="button" class="btn sec" data-act="backup">Haladás mentése / visszatöltése</button></div>';
  v.innerHTML=h;
}
var BKP=null;
function backupCode(){return JSON.stringify({v:1,kw:ST.kw,saved:ST.saved,learn:ST.learn,prog:ST.prog})}
function viewBackup(msg,btn){
  v.innerHTML='<button type="button" class="btn sec" data-act="home">‹ Vissza</button><h2 style="margin-top:12px">Haladás mentése</h2>'+
   '<p class="lead">A haladásod csak ebben a böngészőben van elmentve. Másold ki a kódot, és tárold el magadnak (például egy jegyzetben). Másik eszközön vagy törlés után itt tudod visszatölteni.</p>'+
   '<textarea id="bk" class="bk" readonly rows="5" aria-label="Mentési kód">'+esc(backupCode())+'</textarea>'+
   '<div class="row"><button type="button" class="btn" data-act="bkcopy">Kód másolása</button></div>'+
   '<h3 style="margin-top:22px">Visszatöltés</h3><textarea id="bi" class="bk" rows="5" placeholder="Illeszd ide a mentett kódot" aria-label="Mentett kód beillesztése"></textarea>'+
   '<div class="row"><button type="button" class="btn sec" data-act="bkimp">'+(btn||'Visszatöltés')+'</button></div><div id="bkmsg" class="prog" role="status" style="margin-top:10px">'+(msg||'')+'</div>';
}
function bkMsg(t){var m=document.getElementById('bkmsg');if(m)m.textContent=t}
function importBackup(){
  var t=(document.getElementById('bi')||{}).value||'',o;
  try{o=JSON.parse(t.trim())}catch(e){o=null}
  if(!o||typeof o!=='object'||!o.prog||!o.learn){BKP=null;bkMsg('Ez nem tűnik érvényes mentési kódnak.');return}
  if(BKP!==t){BKP=t;var xp=(o.learn&&o.learn.xp)||0;viewBackup('A visszatöltés felülírja a mostani haladásodat. A kódban '+xp+' pont van. Nyomd meg még egyszer a megerősítéshez.','Igen, felülírom');var bi=document.getElementById('bi');if(bi)bi.value=t;return}
  ST.kw=true;ST.saved=o.saved||{};
  ST.learn=Object.assign({xp:0,streak:0,last:'',goal:20,today:{d:'',ids:{}}},o.learn);ST.learn.goal=20;
  ['en2hu','hu2en'].forEach(function(k){var p=o.prog[k]||{};ST.prog[k]={box:p.box||{},done:p.done||{},stat:p.stat||{}}});
  BKP=null;save();LN.view='home';viewLearn();window.scrollTo(0,0);
}
function viewTopic(){
  var t=LN.t,l=LN.l,us=UNITS.filter(function(u){return u.lvl===l&&u.t===t});
  var cur=us.filter(function(u){return P().done[u.key]===undefined})[0];
  var h='<button type="button" class="btn sec" data-act="home">‹ Vissza</button><h2 style="margin-top:12px">'+esc(T[t].hu)+'</h2><p class="lead">'+l+'. szint · '+LVN[l-1]+'</p>'+
   '<div class="row"><button type="button" class="btn" data-act="practice">Vegyes gyakorlás</button><button type="button" class="btn sec" data-act="buildtopic">Mondatépítés</button></div><div class="row"><button type="button" class="btn sec" data-act="skipall">'+(us.every(function(u){return P().done[u.key]!==undefined})?'Összes egység visszaállítása':'Összes egységet tudom')+'</button></div><div class="path">';
  us.forEach(function(u,n){
    var d=P().done[u.key],isCur=u===cur;
    h+='<div class="nrow"><button type="button" class="node'+(d!==undefined?' done':'')+(isCur?' cur':'')+'" data-act="unit" data-k="'+u.key+'"><span class="dot">'+(d!==undefined?'✓':(n+1))+'</span><span class="ninfo"><b>'+(n+1)+'. egység · '+u.items.length+' tétel</b><span class="prog">'+esc(previewWords(u))+(d>0?' · legjobb: '+d+'%':(d===0?' · átugorva':''))+'</span></span></button>'+
     '<button type="button" class="chip skipb" data-act="skip" data-k="'+u.key+'" aria-pressed="'+(d!==undefined)+'">'+(d!==undefined?'Visszaállít':'Tudom')+'</button></div>';
  });
  h+='</div>';
  v.innerHTML=h;
}

/* ----- exercise helpers ----- */
function normS(s){return strip(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?…;:"“”]/g,'').replace(/\s+/g,' ').trim()}
function normEn(s){return normS(s.replace(/\([^)]*\)/g,' ')).replace(/^(to|a|an|the) /,'')}
function accepted(e){
  var out=[];strip(e.en).split(/\s*\/\s*/).forEach(function(a){out.push(normEn(a))});
  var sy=SYN[e.en];if(sy&&e.k==='N')sy.e.forEach(function(x){out.push(normEn(x[0]))});
  return out.filter(Boolean);
}
function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i]}for(j=1;j<=n;j++)d[0][j]=j;
  for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function gradeTyped(e,input){
  var x=normEn(input);if(!x)return null;
  var acc=accepted(e),main=acc[0];
  if(acc.indexOf(x)>=0)return {ok:true,syn:x!==main&&acc.indexOf(x)>0?main:null};
  for(var i=0;i<acc.length;i++){var a=acc[i],d=lev(x,a);if((a.length>=5&&d<=1)||(a.length>=10&&d<=2))return {ok:true,typo:a}}
  return {ok:false};
}
function distract(e,key,n){
  var ans=norm(strip(e[key])),pool=E.filter(function(x){return x.k===e.k&&x!==e&&norm(strip(x[key]))!==ans});
  pool=shuffle(pool).sort(function(a,b){return (a.t===e.t?0:1)-(b.t===e.t?0:1)});
  var out=[],seen={};seen[ans]=1;
  for(var i=0;i<pool.length&&out.length<n;i++){var tx=strip(pool[i][key]),nk=norm(tx);if(!seen[nk]){seen[nk]=1;out.push(tx)}}
  return out;
}
function wordCount(e){return strip(e.en).trim().split(/\s+/).length}
function plan(e,idx,mode){
  if(mode==='build')return [(SS&&SS.mix&&CAN_SPEAK&&idx%2)?'listen':'order'];
  if(mode==='hear')return ['listen'];
  var b=boxOf(e)[0],ph=e.k==='P',n=wordCount(e),hasKw=!!kwList(e.en);
  var p2=(ph&&n>=3&&n<=10)?'order':((ph&&hasKw)?'cloze':'choose');
  if(mode==='review'||mode==='hard'){
    if(b<=1)return [(idx%2&&CAN_SPEAK)?'listen':'choose'];
    if(ph)return [p2];
    return [b>=3?'type':((CAN_SPEAK&&idx%2)?'listen':'type')];
  }
  return [(idx%3===2&&CAN_SPEAK)?'listen':'choose',ph?p2:'type'];
}
function buildSteps(items,mode){
  var p1=[],p2=[];
  items.forEach(function(e,i){var pl=plan(e,i,mode);p1.push({e:e,t:pl[0]});if(pl[1])p2.push({e:e,t:pl[1]})});
  return shuffle(p1).concat(shuffle(p2));
}
var MIXNEXT=false;
function startSession(mode,items,title,unit){
  var left={};
  SS={mix:MIXNEXT,mode:mode,title:title,unit:unit||null,items:items.slice(),phase:mode==='unit'?'intro':'ex',steps:null,i:0,xp:0,first:{},bad:{},left:left,rq:{},fb:null,cur:null};
  if(SS.phase==='ex')beginExercises();
  viewLearn();window.scrollTo(0,0);
}
function beginExercises(){
  SS.phase='ex';SS.steps=buildSteps(SS.items,SS.mode);SS.i=0;SS.left={};
  SS.steps.forEach(function(s){SS.left[s.e.id]=(SS.left[s.e.id]||0)+1});
  SS.cur=null;
}
var PROPER=/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|american|english|hungarian|british|german|italian|french|spanish|christmas|easter|budapest|hungary|america|england)$/i;
var AMBIG={}; 'the a an is are was were you your this that these those it its my our his her can may and but for not any some one two too very here there now today have has with from will would could should what when where which who how than then them they their there'.split(' ').forEach(function(w){AMBIG[w]=1});
function tileTxt(t){return t.replace(/^[¿"“‘(]+/,'').replace(/[.,!?…;:"”)]+$/,'')}
function lowerFirst(t){return /^(I|I'm|I'd|I'll|I've|Hungary|Hungarian|English|Budapest|Mr|Mrs|Ms|OK)$/.test(t)||!/^[A-Z][a-z'’]*$/.test(t)?t:t.charAt(0).toLowerCase()+t.slice(1)}
function scopeOk(e){return ST.learn.ps==='all'||unlocked(e.l)}
function buildPool(f){
  return E.filter(function(e){
    if(e.k!=='P')return false;
    var a=clean(strip(e.en));if(/[\/]/.test(a)||/\d/.test(a))return false;
    var n=a.split(/\s+/).length;if(n<3||n>10)return false;
    return f?f(e):scopeOk(e);
  });
}
var CONTR=[[/\bwhat's\b/i,'what is'],[/\bit's\b/i,'it is'],[/\bthat's\b/i,'that is'],[/\bthere's\b/i,'there is'],[/\bhere's\b/i,'here is'],[/\blet's\b/i,'let us'],[/\bwhere's\b/i,'where is'],[/\bwho's\b/i,'who is'],[/\bhow's\b/i,'how is'],[/\bI'm\b/,'I am'],[/\bI'd\b/,'I would'],[/\bI'll\b/,'I will'],[/\bI've\b/,'I have'],[/\byou're\b/i,'you are'],[/\bwe're\b/i,'we are'],[/\bcan't\b/i,'cannot'],[/\bwon't\b/i,'will not'],[/\bdon't\b/i,'do not'],[/\bdoesn't\b/i,'does not'],[/\bdidn't\b/i,'did not'],[/\bisn't\b/i,'is not'],[/\baren't\b/i,'are not'],[/\bwasn't\b/i,'was not'],[/\bhaven't\b/i,'have not'],[/\bcouldn't\b/i,'could not'],[/\bwouldn't\b/i,'would not']];
function capIf(src,rep){return /^[A-Z]/.test(src)?rep.charAt(0).toUpperCase()+rep.slice(1):rep}
function formalOf(t){
  var f=t;CONTR.forEach(function(c){f=f.replace(c[0],function(m){return capIf(m,c[1])})});
  if(/\?$/.test(f)&&!/^(excuse|sorry|pardon|please|could|would|may|do you mind|hello|hi|good|thank)/i.test(f)){
    f='Excuse me, '+(/^I\b/.test(f)?f:f.charAt(0).toLowerCase()+f.slice(1));
  }
  return f;
}
function variantsOf(e){
  var full=clean(strip(e.en)),out=[{l:'Normál',t:full}],f=formalOf(full);
  if(f!==full)out.push({l:'Udvarias',t:f});
  var kws=kwList(e.en);
  if(kws&&kws.length){
    var cap=function(x){return x.charAt(0).toUpperCase()+x.slice(1)},q=/\?$/.test(full);
    var wh=full.match(/\b(what time|where|when|who|which|why|how much|how many|how long|how far|how often|how old)\b/i);if(wh&&wh[1].toLowerCase()==='what time')wh=['','when'];
    var whw=wh&&q?wh[1].toLowerCase():'',kk=kws.filter(function(k){return !whw||whw.split(' ').indexOf(normS(k))<0});
    var kt=(kk.length?kk.map(cap).join(', ')+'?'+(whw?' ':''):'')+(whw?cap(whw)+'?':'');if(!kk.length&&!whw)kt=kws.map(cap).join(', ')+(q?'?':'');
    if(normS(kt)!==normS(full))out.push({l:'Kulcsszavakkal',t:kt});
    if(kws.length>1)out.push({l:'Egy szóval',t:cap(kws[0])+(q?'?':'')});
  }
  return out;
}
function varsHtml(e){
  var vs=variantsOf(e);if(vs.length<2)return '';
  return '<div class="vars"><div class="prog">Így is mondhatod:</div>'+vs.map(function(x){return '<div class="vr"><span class="vl">'+x.l+'</span><span class="vt">'+esc(x.t)+'</span><button type="button" class="say" data-act="sayt" data-l="en-GB" data-s="'+esc(x.t)+'" aria-label="Hallgasd meg">▶</button></div>'}).join('')+'</div>';
}
function gradeOrder(q,e){
  var real=q.toks.slice(0,q.nReal).map(normS),mine=q.line.map(function(k){return normS(q.toks[k])});
  /* "please" may open or close the sentence */
  if(real.length>1&&mine.length){
    var rl=real.length-1;
    if(real[rl]==='please'&&mine[0]==='please'&&mine.indexOf('please',1)<0)mine=mine.slice(1).concat('please');
    else if(real[0]==='please'&&mine[mine.length-1]==='please'&&mine.indexOf('please')===mine.length-1)mine=['please'].concat(mine.slice(0,-1));
  }
  if(mine.join(' ')===real.join(' '))return {ok:true};
  var j=0;mine.forEach(function(w){while(j<real.length&&real[j]!==w)j++;if(j<real.length)j++;else j=real.length+1});
  if(j>real.length)return {ok:false};
  var kws=kwList(e.en),set={};mine.forEach(function(w){set[w]=1});
  var cov=kws&&kws.length?kws.filter(function(kw){return normS(kw).split(' ').every(function(w){return set[w]})}).length>=Math.ceil(kws.length/2):mine.length>=Math.ceil(real.length*.6);
  return cov?{ok:true,short:true}:{ok:false};
}
function pickBuild(pool,n){
  var p=shuffle(pool).sort(function(a,b){return boxOf(a)[0]-boxOf(b)[0]}).slice(0,n);
  return p.sort(function(a,b){return wordCount(a)-wordCount(b)});
}
function prepStep(st){
  if(st.q)return st.q;
  var e=st.e,q={};
  if(st.t==='choose'){
    q.rev=Math.random()<.35;
    q.prompt=q.rev?strip(e.en):strip(e.hu);q.ans=q.rev?strip(e.hu):strip(e.en);
    var ds=distract(e,q.rev?'hu':'en',3);
    q.opts=shuffle([{t:q.ans,ok:true}].concat(ds.map(function(d){return {t:d,ok:false}})));
  }else if(st.t==='listen'){
    q.say=strip(e.en);q.ans=strip(e.hu);
    q.opts=shuffle([{t:q.ans,ok:true}].concat(distract(e,'hu',3).map(function(d){return {t:d,ok:false}})));
    q.shown=false;
  }else if(st.t==='type'){
    q.prompt=strip(e.hu);q.ans=clean(strip(e.en));q.hint=false;
  }else if(st.t==='order'){
    var ans=clean(strip(e.en)),toks=ans.split(/\s+/).filter(Boolean).map(tileTxt);
    toks[0]=lowerFirst(toks[0]);
    var nReal=toks.length,build=SS.mode==='build',extra=build?(nReal<=3?1:(nReal<=6?2:3)):(nReal>=5?1:0);
    var have={};toks.forEach(function(t){have[normS(t)]=1});
    var cand=shuffle(E.filter(function(x){return x.k==='P'&&x!==e})).sort(function(a,b){return (a.t===e.t?0:1)-(b.t===e.t?0:1)}),dis=[];
    for(var ci=0;ci<cand.length&&dis.length<extra;ci++){
      var ws=clean(strip(cand[ci].en)).split(/\s+/).map(tileTxt).filter(function(w,wi){return (wi===0||!/^[A-Z]/.test(w))&&w.length>=4&&/^[\p{L}']+$/u.test(w)&&!AMBIG[w.toLowerCase()]&&!have[normS(w)]});
      if(ws.length){var w=lowerFirst(ws[Math.floor(Math.random()*ws.length)]);if(PROPER.test(w)){continue}if(!have[normS(w)]){have[normS(w)]=1;dis.push(w)}}
    }
    toks=toks.concat(dis);
    var idx=toks.map(function(t,k){return k}),sh=shuffle(idx),tries=0;
    while(sh.join()===idx.join()&&tries++<5)sh=shuffle(idx);
    q.listen=false;q.shown=false;q.toks=toks;q.nReal=nReal;q.order=sh;q.line=[];q.prompt=strip(e.hu);q.ans=ans;q.hint=false;
  }else if(st.t==='cloze'){
    var kws=kwList(e.en),kw=kws[0];
    q.kw=kw;q.prompt=strip(e.hu);
    q.text=e.en.replace('*'+kw+'*','\u0001').replace(/\*/g,'');
    q.typed=boxOf(e)[0]>=2;q.ans=kw;
    var pool=[];E.forEach(function(x){if(x.k==='P'&&x!==e){var k2=kwList(x.en);if(k2)k2.forEach(function(w){if(norm(w)!==norm(kw)&&pool.indexOf(w)<0)pool.push(w)})}});
    q.opts=shuffle([{t:kw,ok:true}].concat(shuffle(pool).slice(0,3).map(function(d){return {t:d,ok:false}})));
  }
  st.q=q;return q;
}

/* ----- session views ----- */
function xpBadge(){return '<span class="xpb">+'+SS.xp+'</span>'}
function topBar(){
  var total=SS.steps?SS.steps.length:1,pct=SS.steps?Math.round(100*SS.i/total):0;
  return '<div class="ltop"><button type="button" class="ib" data-act="quit" aria-label="Kilépés"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="lbar"><i style="width:'+pct+'%"></i></div>'+xpBadge()+'</div>';
}
function viewSession(){
  if(SS.phase==='intro'){
    v.innerHTML='<button type="button" class="btn sec" data-act="quit">‹ Vissza</button><h2 style="margin-top:12px">'+esc(SS.title)+'</h2><p class="lead">Nézd át a tételeket, hallgasd meg őket, és koppints bármelyik szóra a fordításáért. Utána jönnek a feladatok.</p>'+SS.items.map(card).join('')+'<button type="button" class="btn big more" data-act="begin">Kezdjük a gyakorlást</button>';
    return;
  }
  if(SS.phase==='done'){viewDone();return}
  var st=SS.steps[SS.i],q=prepStep(st),fb=SS.fb,h=topBar()+'<div class="q">';
  var lock=fb?' disabled':'';
  if(st.t==='choose'){
    h+='<div class="prog">'+(q.rev?'Mit jelent magyarul?':'Hogy mondod angolul?')+'</div><div class="prompt">'+esc(q.prompt)+'</div>'+
       (q.rev?'<button type="button" class="say" data-act="sayc">Hallgasd meg</button>':'')+optsHtml(q,fb);
  }else if(st.t==='listen'){
    h+='<div class="prog">Mit hallasz? Válaszd ki a magyar jelentését.</div><div class="row" style="margin:8px 0 14px"><button type="button" class="btn" data-act="sayc">Lejátszás</button>'+
       (q.shown?'<span class="prompt" style="margin:0">'+esc(q.say)+'</span>':'<button type="button" class="btn sec" data-act="reveal">Nem hallom, mutasd</button>')+'</div>'+optsHtml(q,fb);
  }else if(st.t==='type'){
    h+='<div class="prog">Írd le angolul</div><div class="prompt">'+esc(q.prompt)+'</div>'+
       (q.hint?'<div class="prog">Tipp: '+esc(q.ans.charAt(0))+' … ('+q.ans.length+' betű)</div>':'')+
       '<input type="text" id="ti" class="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="angolul…"'+lock+'>'+
       (fb?'':'<div class="row" style="margin-top:10px"><button type="button" class="btn" data-act="chk">Ellenőrzés</button><button type="button" class="btn sec" data-act="hint">Tipp</button><button type="button" class="btn sec" data-act="giveup">Nem tudom</button></div>');
  }else if(st.t==='order'){
    var bd=SS.mode==='build';
    var hear=q.listen&&!q.shown&&!fb;
    h+='<div class="prog">'+(q.listen?'Hallgasd meg, és rakd össze angolul':(bd?'Rakd össze a mondatot angolul':'Rakd sorba a mondatot angolul'))+' · koppints a szavakra</div>'+
       (hear?'<div class="row" style="margin:8px 0 14px"><button type="button" class="btn" data-act="sayc">Lejátszás</button><button type="button" class="btn sec" data-act="reveal">Nem hallom, mutasd a magyart</button></div>':'<div class="prompt">'+wrapW(q.prompt,'hu')+'</div>')+
       (q.hint?'<div class="prog" style="margin:-6px 0 8px">Az első szó: <b>'+esc(q.toks[0])+'</b></div>':'')+
       '<div class="line'+(fb?(fb.ok?(fb.short?' warn':' ok'):' no'):'')+'" id="line">'+
       q.line.map(function(k){return '<button type="button" class="tile" data-act="untile" data-k="'+k+'"'+lock+'>'+esc(q.toks[k])+'</button>'}).join('')+'</div><div class="bank">'+
       q.order.map(function(k){return q.line.indexOf(k)>=0?'<span class="tile ghost" aria-hidden="true">'+esc(q.toks[k])+'</span>':'<button type="button" class="tile" data-act="tile" data-k="'+k+'"'+lock+'>'+esc(q.toks[k])+'</button>'}).join('')+'</div>'+
       (fb?'':'<div class="row" style="margin-top:14px"><button type="button" class="btn" data-act="chkord"'+(q.line.length?'':' disabled')+'>Ellenőrzés</button>'+(q.line.length?'<button type="button" class="btn sec" data-act="clearline">Törlés</button>':'')+'<button type="button" class="btn sec" data-act="hint">Tipp</button></div>');
  }else if(st.t==='cloze'){
    var shown=esc(q.text).replace('\u0001','<span class="blank">'+(fb?esc(q.kw):'_____')+'</span>');
    h+='<div class="prog">Egészítsd ki a hiányzó szót</div><div class="prompt" style="font-size:1.1rem">'+esc(q.prompt)+'</div><div class="prompt cl">'+shown+'</div>'+
       (q.typed?('<input type="text" id="ti" class="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="hiányzó szó"'+lock+'>'+(fb?'':'<div class="row" style="margin-top:10px"><button type="button" class="btn" data-act="chk">Ellenőrzés</button><button type="button" class="btn sec" data-act="hint">Tipp</button><button type="button" class="btn sec" data-act="giveup">Nem tudom</button></div>')):optsHtml(q,fb));
  }
  h+='</div>';
  if(fb){
    h+='<div class="fb '+(fb.ok?(fb.short?'warn':'good'):'bad')+'"><b>'+(fb.ok?(fb.short?'Jó, érthető!':'Helyes!'):'Nem egészen.')+'</b> '+(fb.note?esc(fb.note):'')+
       (fb.ok?'':mineHtml(st,fb))+'<div class="fbans">'+esc(fullAnswer(st))+'</div>'+(fb.ok&&st.t==='order'&&st.e.k==='P'?varsHtml(st.e):'')+'<div class="row"><button type="button" class="btn" data-act="next">Tovább</button><button type="button" class="say" data-act="sayfull">Hallgasd meg</button></div></div>';
  }
  v.innerHTML=h;
  var ti=$('#ti');if(ti&&!fb)ti.focus();
  if(ti&&fb)ti.value=SS.fb.typed||'';
}
function glossOne(w,lang){
  var r=lookup(w,lang);if(!r||!r.items||!r.items.length)return '?';
  return String(r.items[0]).replace(/\([^)]*\)/g,'').split(/\s*[;\/]\s*/)[0].trim()||'?';
}
function chosenHtml(text,lang){
  var other=lang==='en'?'hu':'en',t=normS(text),hit=null;
  for(var i=0;i<E.length;i++){if(E[i].k==='P'&&normS(strip(E[i][lang]))===t){hit=E[i];break}}
  var h='<div class="mine"><div class="prog">Amit választottál:</div><div class="prompt sm">'+wrapW(text,lang)+'</div>';
  if(hit)h+='<div class="prog">Jelentése: <b>'+esc(strip(hit[other]))+'</b></div>';
  else{
    var ws=text.match(/[\p{L}][\p{L}'’-]*/gu)||[];
    h+='<div class="prog">Szavanként: '+ws.map(function(w){return '<b>'+esc(w)+'</b> = '+esc(glossOne(w,lang))}).join(' · ')+'</div>';
  }
  return h+'</div>';
}
function mineHtml(st,fb){
  var q=st.q;
  if(st.t==='order'&&fb.typed)return chosenHtml(fb.typed,'en');
  if((st.t==='choose'||st.t==='listen')&&fb.pick!==undefined&&q.opts[fb.pick])return chosenHtml(q.opts[fb.pick].t,st.t==='listen'?'hu':(q.rev?'hu':'en'));
  if(st.t==='type'&&fb.typed&&fb.typed.trim())return chosenHtml(fb.typed,'en');
  if(st.t==='cloze'&&fb.pick!==undefined&&q.opts&&q.opts[fb.pick])return chosenHtml(q.opts[fb.pick].t,'en');
  if(st.t==='cloze'&&fb.typed&&fb.typed.trim())return chosenHtml(fb.typed,'en');
  return '';
}
function fullAnswer(st){return strip(st.e.en)+'  —  '+strip(st.e.hu)}
function optsHtml(q,fb){
  return '<div class="opts">'+q.opts.map(function(o,i){
    var c='opt';if(fb){if(o.ok)c+=' ok';else if(i===fb.pick)c+=' no'}
    return '<button type="button" class="'+c+'" data-act="opt" data-i="'+i+'"'+(fb?' disabled':'')+'>'+esc(o.t)+'</button>';}).join('')+'</div>';
}
function recordItem(e){
  /* called when the last planned exercise of an item finished */
  var b=boxOf(e)[0],bad=!!SS.bad[e.id],nb=bad?1:Math.min(6,b+1);
  P().box[e.id]=[nb,Date.now()+DAYS[nb]*86400000];
  var s=P().stat[e.id]||[0,0];if(bad)s[1]++;else s[0]++;P().stat[e.id]=s;
}
function recordBuild(e){
  var bad=!!SS.bad[e.id],s=P().stat[e.id]||[0,0],bx=P().box[e.id];
  if(bad){s[1]++;if(!bx||bx[0]>1)P().box[e.id]=[1,Date.now()+DAYS[1]*86400000]}else s[0]++;
  P().stat[e.id]=s;
}
function answer(ok,info){
  var st=SS.steps[SS.i],e=st.e;info=info||{};
  var first=!st.again;
  if(first){
    if(!ok)SS.bad[e.id]=true;
    SS.left[e.id]--;
    if(SS.left[e.id]<=0){if(SS.mode==='build'||SS.mode==='hear')recordBuild(e);else recordItem(e)}
  }
  if(ok){SS.xp+=info.short?3:(first?5:2);dayState().ids[e.id]=1}
  SS.fb={ok:ok,short:!!info.short,note:info.note||'',pick:info.pick,typed:info.typed};
  save();viewLearn();
}
function advance(){
  var st=SS.steps[SS.i];
  if(!SS.fb.ok&&!st.again&&!SS.rq[st.e.id]){
    SS.rq[st.e.id]=1;
    var at=Math.min(SS.steps.length,SS.i+4);
    SS.steps.splice(at,0,{e:st.e,t:SS.mode==='build'?'order':(SS.mode==='hear'?'listen':'choose'),again:true});
  }
  SS.fb=null;SS.i++;
  if(SS.i>=SS.steps.length)finishSession();else viewLearn();
  window.scrollTo(0,0);
}
function finishSession(){
  var n=SS.items.length,bad=Object.keys(SS.bad).length,acc=n?(n-bad)/n:1;
  SS.acc=acc;SS.passed=acc>=0.7;
  if(SS.mode==='unit'&&SS.passed){var old=P().done[SS.unit.key];P().done[SS.unit.key]=Math.max(old||0,Math.round(acc*100));SS.xp+=10}
  else SS.xp+=3;
  ST.learn.xp+=SS.xp;bumpStreak();markDay();save();
  SS.phase='done';viewLearn();
}
function viewDone(){
  var n=SS.items.length,missed=SS.items.filter(function(e){return SS.bad[e.id]});
  var nx=(SS.mode==='unit'&&SS.passed)?nextUnit():null;
  var h='<h2>'+(SS.mode==='unit'?(SS.passed?'Egység kész!':'Majdnem!'):(SS.mode==='build'?'Mondatok kész!':(SS.mode==='hear'?'Hallgatós kör kész!':'Gyakorlás kész!')))+'</h2>'+
   '<div class="dash"><div class="dstats big"><div><b>'+Math.round(SS.acc*100)+'%</b><span>elsőre helyes</span></div><div><b>+'+SS.xp+'</b><span>pont</span></div><div><b>'+streakNow()+'</b><span>napos széria</span></div></div></div>'+
   '<p class="lead">Ma '+goalDone()+' / '+ST.learn.goal+' tételt gyakoroltál'+(goalDone()>=ST.learn.goal?' — a napi célod megvan.':'.')+(SS.mode==='unit'&&!SS.passed?' Az egység kipipálásához legalább 70% kell. Próbáld újra.':'')+(SS.mode==='hear'?' Hallás után '+(n-missed.length)+' / '+n+' mondatot értettél meg elsőre.':'')+(SS.mode!=='unit'&&SS.mode!=='review'&&SS.mode!=='hard'&&SS.mode!=='practice'&&missed.length?' A rontott mondatok bekerültek az Ismétlésbe és a Nehéz szavak közé.':'')+'</p>';
  if(missed.length){
    h+='<h3>Ezeket érdemes még átnézni</h3>'+missed.map(card).join('')+'<div class="row" style="margin:6px 0 14px"><button type="button" class="btn" data-act="again">Hibák gyakorlása</button></div>';
  }
  h+='<div class="row">'+(nx?'<button type="button" class="btn big" data-act="nextunit"><small>Következő egység</small>'+esc(unitTitle(nx))+'</button>':'')+
     (SS.mode==='unit'&&!SS.passed?'<button type="button" class="btn" data-act="retryunit">Egység újra</button>':'')+
     (SS.mode==='build'?'<button type="button" class="btn" data-act="buildagain">Újabb mondatok</button>':'')+(SS.mode==='hear'?'<button type="button" class="btn" data-act="hearagain">Új kör</button>':'')+'<button type="button" class="btn sec" data-act="quit">Vissza a kurzushoz</button></div>';
  v.innerHTML=h;
}

/* ----- learn actions ----- */
function learnAct(a,b){
  var L=ST.learn;
  switch(a){
    case 'ulv':{var U2=ST.learn.ul=ST.learn.ul||{};U2[+b.dataset.l]=true;save();viewLearn();return true}
    case 'skip':{var k=b.dataset.k,D=P().done;if(D[k]===undefined)D[k]=0;else delete D[k];save();viewTopic();return true}
    case 'skipall':{var us2=UNITS.filter(function(u){return u.lvl===LN.l&&u.t===LN.t}),all=us2.every(function(u){return P().done[u.key]!==undefined});us2.forEach(function(u){if(all)delete P().done[u.key];else if(P().done[u.key]===undefined)P().done[u.key]=0});save();viewTopic();return true}
    case 'topic':LN={view:'topic',t:+b.dataset.t,l:+b.dataset.l};viewLearn();window.scrollTo(0,0);return true;
    case 'home':LN.view='home';BKP=null;viewLearn();window.scrollTo(0,0);return true;
    case 'backup':LN.view='backup';viewBackup();window.scrollTo(0,0);return true;
    case 'bkcopy':{var code=backupCode(),ta=document.getElementById('bk');
      var sel=function(){if(ta){ta.focus();ta.select()}};
      try{navigator.clipboard.writeText(code).then(function(){bkMsg('A kód a vágólapra került.')},function(){sel();bkMsg('Jelöld ki és másold ki a kódot.')})}catch(e){sel();bkMsg('Jelöld ki és másold ki a kódot.')}
      return true}
    case 'bkimp':importBackup();return true;
    case 'unit':case 'retryunit':{
      var k=a==='unit'?b.dataset.k:SS.unit.key,u=UNITS.filter(function(x){return x.key===k})[0];if(!u)return true;
      startSession('unit',u.items,unitTitle(u),u);return true}
    case 'nextunit':case 'cont':{var nx=nextUnit();if(nx)startSession('unit',nx.items,unitTitle(nx),nx);return true}
    case 'rev':{var d=dueItems().slice(0,12);if(d.length)startSession('review',d,'Ismétlés');return true}
    case 'hard':{var hd=hardItems().slice(0,10);if(hd.length)startSession('hard',hd,'Nehéz szavak');return true}
    case 'practice':{
      var pool=E.filter(function(e){return e.t===LN.t&&e.l===LN.l});
      pool=shuffle(pool).sort(function(x,y){return boxOf(x)[0]-boxOf(y)[0]}).slice(0,10);
      startSession('practice',pool,T[LN.t].hu+' · gyakorlás');return true}
    case 'again':{var ms=SS.items.filter(function(e){return SS.bad[e.id]}),bm=SS.mode==='build',hm=SS.mode==='hear';if(ms.length)startSession(bm?'build':(hm?'hear':'practice'),ms,bm?'Mondatépítés · hibák':(hm?'Hallgatós kör · hibák':'Hibák gyakorlása'));return true}
    case 'hear':case 'hearagain':{var hp=buildPool(function(e){return scopeOk(e)&&wordCount(e)<=8}).filter(function(e){return true});hp=shuffle(hp).slice(0,10);if(hp.length)startSession('hear',hp,'Hallgatós kör');return true}
    case 'ps':ST.learn.ps=b.dataset.m==='all'?'all':'unl';save();viewLearn();return true;
    case 'pm':ST.learn.pm=b.dataset.m;LN.po=true;save();viewLearn();return true;
    case 'prac':{LN.po=false;var pm=pmode();
      if(pm==='hear'){return learnAct('hear',b)}
      if(pm==='mix'){var mp=pickBuild(buildPool(),10);if(mp.length){MIXNEXT=true;startSession('build',mp,'Vegyes gyakorlás');MIXNEXT=false}return true}
      return learnAct('build',b)}
    case 'build':{var bp=pickBuild(buildPool(),8);if(bp.length)startSession('build',bp,'Mondatépítés');return true}
    case 'buildtopic':{var bt=pickBuild(buildPool(function(e){return e.t===LN.t&&e.l===LN.l}),8);if(bt.length)startSession('build',bt,T[LN.t].hu+' · mondatépítés');return true}
    case 'buildagain':{var b2=pickBuild(buildPool(),8);if(b2.length)startSession('build',b2,'Mondatépítés');return true}
    case 'quit':SS=null;viewLearn();window.scrollTo(0,0);return true;
    case 'begin':beginExercises();viewLearn();window.scrollTo(0,0);return true;
    case 'next':advance();return true;
  }
  if(!SS||SS.phase!=='ex')return false;
  var st=SS.steps[SS.i];if(!st)return false;var q=prepStep(st);
  if(a==='opt'&&!SS.fb){var i=+b.dataset.i,ok=q.opts[i].ok;answer(ok,{pick:i});return true}
  if(a==='sayc'&&st.t==='order'){speak(q.ans,'en-GB');return true}
  if(a==='sayc'){speak(st.t==='choose'?(q.rev?q.prompt:q.ans):q.say,'en-GB');return true}
  if(a==='sayfull'){speak(strip(st.e.en),'en-GB');return true}
  if(a==='reveal'){q.shown=true;viewLearn();return true}
  if(a==='hint'){q.hint=true;var val=($('#ti')||{}).value||'';viewLearn();var t2=$('#ti');if(t2){t2.value=val;t2.focus()}return true}
  if(a==='giveup'&&!SS.fb){answer(false,{note:''});return true}
  if(a==='chk'&&!SS.fb){
    var inp=$('#ti'),val2=inp?inp.value:'';
    if(st.t==='cloze'){var okc=normEn(val2)===normEn(q.kw)||(normEn(q.kw).length>=5&&lev(normEn(val2),normEn(q.kw))<=1);if(!normEn(val2))return true;answer(okc,{typed:val2});return true}
    var g=gradeTyped(st.e,val2);if(!g)return true;
    var note=g.typo?'Kis elütés, de elfogadjuk. Helyesen: '+g.typo+'.':(g.syn?'Ez is jó. A szótári alak: '+g.syn+'.':'');
    answer(g.ok,{typed:val2,note:note});return true;
  }
  if(a==='tile'&&!SS.fb){var k=+b.dataset.k;if(q.line.indexOf(k)<0)q.line.push(k);viewLearn();return true}
  if(a==='untile'&&!SS.fb){var k2=+b.dataset.k,p2=q.line.indexOf(k2);if(p2>=0)q.line.splice(p2,1);viewLearn();return true}
  if(a==='clearline'&&!SS.fb){q.line=[];viewLearn();return true}
  if(a==='chkord'&&!SS.fb){
    if(!q.line.length)return true;
    var mine=q.line.map(function(k){return q.toks[k]}).join(' ');
    var g3=gradeOrder(q,st.e);
    answer(g3.ok,{typed:mine,short:g3.short,note:g3.short?'Rövidebb, kulcsszavas változat, de így is megértenek.':''});return true;
  }
  return false;
}
document.addEventListener('keydown',function(e){
  if(e.key==='Enter'&&e.target&&e.target.id==='ti'&&SS&&SS.phase==='ex'&&!SS.fb){learnAct('chk',e.target)}
});

