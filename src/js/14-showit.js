/* ---------- "show it" screen + SOS ---------- */
var SHOW=null;
function showIt(o){
  SHOW={en:o.en,hu:o.hu||'',kw:false,e:o.e||null};
  paintShow();
}
function paintShow(){
  var old=document.getElementById('showit');if(old)old.remove();
  if(!SHOW)return;
  var kws=SHOW.e?kwList(SHOW.e.en):null;
  var txt=SHOW.kw&&kws?kws.join(' · '):clean(strip(SHOW.en));
  var d=document.createElement('div');d.id='showit';d.className='showit';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML='<button type="button" class="showx" data-act="showx" aria-label="Bezár">&#10005;</button>'+
   '<div class="showbody"><div class="showhint">Mutasd meg a telefont</div><div class="showen" lang="en">'+esc(txt)+'</div>'+
   '<div class="showpr"><span class="ipa">'+esc(ipaEn(txt))+'</span><span class="rsp">('+esc(pronEn(txt))+')</span></div><div class="showhu">'+esc(clean(strip(SHOW.hu)))+'</div></div>'+
   '<div class="showbar">'+(kws?'<button type="button" class="btn sec" data-act="showkw">'+(SHOW.kw?'Teljes mondat':'Csak kulcsszavak')+'</button>':'')+
   '<button type="button" class="btn" data-act="showsay">'+ICON.say+' Hallgasd meg</button></div>';
  document.body.appendChild(d);document.body.classList.add('showing');
}
function closeShow(){SHOW=null;var o=document.getElementById('showit');if(o)o.remove();document.body.classList.remove('showing')}

var SOS=[
 ['Help!','Segítség!'],
 ['I need a doctor.','Orvosra van szükségem.'],
 ['Please call an ambulance.','Hívjon mentőt, kérem!'],
 ['Please call the police.','Hívja a rendőrséget, kérem!'],
 ['I have chest pain.','Mellkasi fájdalmam van.'],
 ['I can\'t breathe.','Nem kapok levegőt.'],
 ['I am allergic to nuts.','Diófélékre allergiás vagyok.'],
 ['My passport was stolen.','Ellopták az útlevelemet.'],
 ['I\'m lost.','Eltévedtem.'],
 ['Where is the hospital?','Hol van a kórház?'],
 ['I speak Hungarian. Please speak slowly.','Magyarul beszélek. Kérem, beszéljen lassan.']
];
function viewSos(){
  var h='<h2>SOS</h2><p class="lead">Vészhelyzetben koppints egy mondatra: teljes képernyőn, nagy betűkkel megmutathatod valakinek.</p>'+
   '<div class="sosnum"><div class="sosbig"><b>112</b><span>Általános segélyhívó (az egész EU-ban, ingyenes)</span></div>'+
   '<div class="sosrow"><div><b>104</b><span>Mentők</span></div><div><b>107</b><span>Rendőrség</span></div><div><b>105</b><span>Tűzoltók</span></div></div></div>'+
   '<div class="soslist">';
  SOS.forEach(function(s,i){h+='<button type="button" class="sosbtn" data-act="sosshow" data-i="'+i+'"><span class="sosen">'+esc(s[0])+'</span><span class="soshu">'+esc(s[1])+'</span></button>'});
  v.innerHTML=h+'</div><p class="hint">Hívás előtt ellenőrizd, hogy az országban érvényes-e a szám; a 112 mindenhol működik az EU-ban.</p>';
}

/* extra click actions for the new screens; returns true when handled */
function extraAct(a,b){
  var L=LG();
  switch(a){
    case 'show':{var e=E[+b.dataset.i];showIt({en:e.en,hu:e.hu,e:e});return true}
    case 'showx':closeShow();return true;
    case 'showkw':SHOW.kw=!SHOW.kw;paintShow();return true;
    case 'showsay':{var kws=SHOW.e?kwList(SHOW.e.en):null;speak(SHOW.kw&&kws?kws.join(', '):clean(strip(SHOW.en)),'en-GB');return true}
    case 'sosshow':{var s=SOS[+b.dataset.i];showIt({en:s[0],hu:s[1]});return true}
    case 'dlg':DS.id=b.dataset.v;DS.open={};DS.playing=false;try{speechSynthesis.cancel()}catch(x){}
      [].forEach.call(document.querySelectorAll('[data-act=dlg]'),function(c){c.setAttribute('aria-pressed',c.dataset.v===DS.id)});paintDialog();return true;
    case 'dreveal':{if(DS.hide){DS.open[DS.id+b.dataset.i]=1;paintDialog()}return true}
    case 'dshow':{var d=DLG.filter(function(x){return x.id===DS.id})[0],l=d.lines[+b.dataset.i];showIt({en:l[1],hu:l[2]});return true}
    case 'dplay':{var dd=DLG.filter(function(x){return x.id===DS.id})[0];try{speechSynthesis.cancel()}catch(x){}DS.playing=true;speakSeq(dd.lines,0);return true}
    case 'nmmode':NM.mode=b.dataset.v;NM.n=0;NM.ok=0;nmNext();return true;
    case 'nmsay':speak(NM.q.txt,'en-GB');return true;
    case 'nmshow':NM.show=true;paintNums(false);return true;
    case 'nmpick':{var q=NM.q;if(q.done)return true;q.pick=+b.dataset.i;q.done=true;if(q.opts[q.pick].v===q.ans)NM.ok++;paintNums(false);return true}
    case 'nmnext':NM.n++;if(NM.n<NM.total)nmNext();else paintNums(false);return true;
    case 'nmnew':NM.n=0;NM.ok=0;nmNext();return true;
  }
  return false;
}
