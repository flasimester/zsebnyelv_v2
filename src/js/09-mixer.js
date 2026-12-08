/* ---------- word mixer ---------- */
var FR=[
 {l:{en:'Where is …?',hu:'Hol van …?'},t:{hu:'Hol van {w}?',en:'Where {w}?'},g:{en:'where · {w}',hu:'hol · {w}'}},
 {l:{en:'Where can I buy …?',hu:'Hol lehet venni …?'},t:{hu:'Hol kapható {w}?',en:'Where buy {w}?'},g:{en:'where buy · {w}',hu:'hol venni · {w}'}},
 {l:{en:'Where is the nearest …?',hu:'Hol van a legközelebbi …?'},t:{hu:'Hol a legközelebbi {w}?',en:'Nearest {w}, where?'},g:{en:'nearest · {w}',hu:'legközelebbi · {w}'}},
 {l:{en:'I need …',hu:'Szükségem van …'},t:{hu:'{w} kell.',en:'Need {w}.'},g:{en:'need · {w}',hu:'kell · {w}'}},
 {l:{en:'… please',hu:'… kérem'},t:{hu:'{w}, kérem.',en:'{w}, please.'},g:{en:'{w} · please',hu:'{w} · kérem'}},
 {l:{en:'I would like …',hu:'Szeretnék …'},t:{hu:'Kérek {w}.',en:'I want {w}.'},g:{en:'I want · {w}',hu:'kérek · {w}'}},
 {l:{en:'Another … please',hu:'Még egy … kérem'},t:{hu:'Még egy {w}, kérem.',en:'Another {w}, please.'},g:{en:'one more · {w}',hu:'még egy · {w}'}},
 {l:{en:'Without …',hu:'… nélkül'},t:{hu:'{w} nélkül, kérem.',en:'Without {w}, please.'},g:{en:'without · {w}',hu:'nélkül · {w}'}},
 {l:{en:'I don’t want …',hu:'Nem kérek …'},t:{hu:'Nem kérek {w}.',en:'No {w}, thanks.'},g:{en:'no · {w}',hu:'nem · {w}'}},
 {l:{en:'Do you have …?',hu:'Van …?'},t:{hu:'Van {w}?',en:'Have {w}?'},g:{en:'have? · {w}',hu:'van? · {w}'}},
 {l:{en:'Is there … here?',hu:'Van itt …?'},t:{hu:'Van itt {w}?',en:'{w} here?'},g:{en:'here? · {w}',hu:'itt? · {w}'}},
 {l:{en:'How much is …?',hu:'Mennyi …?'},t:{hu:'{w} mennyi?',en:'How much {w}?'},g:{en:'how much · {w}',hu:'mennyi · {w}'}},
 {l:{en:'Is … open?',hu:'… nyitva van?'},t:{hu:'{w} nyitva van?',en:'{w} open?'},g:{en:'open? · {w}',hu:'nyitva? · {w}'}},
 {l:{en:'Is … far?',hu:'… messze van?'},t:{hu:'Messze van {w}?',en:'{w} far?'},g:{en:'far? · {w}',hu:'messze? · {w}'}},
 {l:{en:'… doesn’t work',hu:'… nem működik'},t:{hu:'{w} nem működik.',en:'{w} not working.'},g:{en:'{w} · not working',hu:'{w} · nem működik'}},
 {l:{en:'… is lost',hu:'… elveszett'},t:{hu:'{w} elveszett.',en:'{w} lost.'},g:{en:'{w} · lost',hu:'{w} · elveszett'}},
 {l:{en:'My … hurts',hu:'Fáj a …'},t:{hu:'Fáj: {w}.',en:'{w} hurts.'},g:{en:'{w} · hurts',hu:'{w} · fáj'}},
 {l:{en:'My … is injured',hu:'Megsérült a …'},t:{hu:'{w} megsérült.',en:'{w} injured.'},g:{en:'{w} · injured',hu:'{w} · megsérült'}},
 {l:{en:'I have …',hu:'Nekem … van'},t:{hu:'{w} van.',en:'I have {w}.'},g:{en:'I have · {w}',hu:'nálam van · {w}'}},
 {l:{en:'I don’t understand …',hu:'Nem értem …'},t:{hu:'Nem értem: {w}.',en:'Don’t understand {w}.'},g:{en:'don’t understand · {w}',hu:'nem értem · {w}'}},
 {l:{en:'When is …?',hu:'Mikor van …?'},t:{hu:'Mikor van {w}?',en:'When {w}?'},g:{en:'when · {w}',hu:'mikor · {w}'}},
 {l:{en:'How do I get to …?',hu:'Hogy jutok el …?'},t:{hu:'Hogy jutok: {w}?',en:'How get to {w}?'},g:{en:'how get to · {w}',hu:'hogy jutok · {w}'}},
 {l:{en:'Will there be … tomorrow?',hu:'Lesz … holnap?'},t:{hu:'Holnap {w}?',en:'Tomorrow {w}?'},g:{en:'tomorrow · {w}',hu:'holnap · {w}'}},
 {l:{en:'I’m looking for …',hu:'Keresem …'},t:{hu:'Keresem: {w}.',en:'Looking for {w}.'},g:{en:'looking for · {w}',hu:'keresem · {w}'}},
 {l:{en:'It is …',hu:'Ez …'},t:{hu:'Ez {w}.',en:'It is {w}.'},g:{en:'it is · {w}',hu:'ez · {w}'}},
 {l:{en:'Is it …?',hu:'Ez … ?'},t:{hu:'Ez {w}?',en:'Is it {w}?'},g:{en:'is it · {w}',hu:'ez · {w}?'}},
 {l:{en:'Too …',hu:'Túl …'},t:{hu:'Túl {w}.',en:'Too {w}.'},g:{en:'too · {w}',hu:'túl · {w}'}},
 {l:{en:'Not …',hu:'Nem …'},t:{hu:'Nem {w}.',en:'Not {w}.'},g:{en:'not · {w}',hu:'nem · {w}'}},
 {l:{en:'I am …',hu:'… vagyok'},t:{hu:'{w} vagyok.',en:'I am {w}.'},g:{en:'I am · {w}',hu:'{w} · vagyok'}},
 {l:{en:'Are you …?',hu:'… vagy?'},t:{hu:'{w} vagy?',en:'Are you {w}?'},g:{en:'are you · {w}',hu:'{w} · vagy?'}},
 {l:{en:'I want to …',hu:'Szeretnék …'},t:{hu:'Szeretnék {w}.',en:'I want to {w}.'},g:{en:'I want · {w}',hu:'szeretnék · {w}'}},
 {l:{en:'Can I …?',hu:'Szabad …?'},t:{hu:'Szabad {w}?',en:'Can I {w}?'},g:{en:'can I · {w}',hu:'szabad · {w}?'}},
 {l:{en:'Where can I …?',hu:'Hol lehet …?'},t:{hu:'Hol lehet {w}?',en:'Where can I {w}?'},g:{en:'where can I · {w}',hu:'hol lehet · {w}?'}},
 {l:{en:'I don’t want to …',hu:'Nem szeretnék …'},t:{hu:'Nem szeretnék {w}.',en:'I don’t want to {w}.'},g:{en:'I don’t want · {w}',hu:'nem szeretnék · {w}'}},
 {l:{en:'I can’t …',hu:'Nem tudok …'},t:{hu:'Nem tudok {w}.',en:'I can’t {w}.'},g:{en:'I can’t · {w}',hu:'nem tudok · {w}'}},
 {l:{en:'Is it possible to …?',hu:'Lehetséges …?'},t:{hu:'Lehetséges {w}?',en:'Possible to {w}?'},g:{en:'possible · {w}',hu:'lehetséges · {w}?'}}
];

/* which frames make sense for which word (class-based) */
var WC={};
(function(){
 var d={
  svc:'hospital|pharmacy|embassy|bank|post office|petrol station|exchange office|supermarket|shop|hotel|hostel|campsite|reception|shopping centre',
  amen:'toilet|room|bathroom|balcony|car park|swimming pool|sauna|spa|apartment|bank machine (ATM)',
  area:'street|square|bridge|corner|crossroads|traffic light|river|stairs|exit|entrance|hill|mountain|lake|island|forest|road|motorway|city|village|neighbourhood|district|suburb|old town|city centre|river Danube|castle hill|bridge (chain bridge)|view|statue|fountain|monument|sea|beach|platform|gate|customs',
  pro:'doctor|nurse|police|dentist|ambulance|waitress|police officer|driver|tour guide|ticket inspector|cashier|waiter',
  symptom:'pain|fever|allergy|cough',
  doc:"passport|ID card|visa|driver's licence|boarding pass|prescription",
  vehicle:'train|bus|tram|metro|taxi|boat|plane|ferry|bicycle|car|scooter|flight',
  gadget:'phone|charger|battery|camera|SIM card|headphones|power bank|cable|computer|printer|hair dryer|iron|torch|plug adapter|lock|television',
  fixture:'lift|shower|safe|socket|heating|air conditioning|hot water|wifi|internet|ticket machine|bed|chair|high chair|table|locker',
  fix2:'door|window|curtain|light',
  dev:'app|screen|signal',
  info:'size|discount|receipt|menu|bill|wine list|breakfast menu|timetable|map|address|language|translation|message|email|phone number|password|reservation|seat|insurance|X-ray',
  abs:'price|sale|tip|floor|history|temperature|degree|call|photo',
  item:'towel|soap|toilet paper|pillow|blanket|sheet|portion',
  event:'tour|concert|festival|opera|exhibition|massage|music|band|dance|swim',
  money:'money|cash|card|credit card|coin|banknote|change (coins)|forint|euro|dollar|pound',
  weather:'sun|rain|snow|wind|cloud|fog|storm',
  pet:'dog|cat|bird|horse',
  thing:'medicine|plaster|bandage|painkiller|sunscreen|insect repellent|thermometer|vitamins|swimming cap|flip-flops|folk art',
  food:'breakfast|drink',
  place:'ticket office',
  adjg:'big|small|hot|cold|warm|expensive|fast|slow|loud|quiet|long|short|wide|high|low|thick|thin|full|dirty|difficult|old|wet|dry|soft|hard|strong|weak|spicy|sweet|sour|salty|bitter',
  adjp:'tired|hungry|thirsty|sick|happy|sad|ready|lucky|careful|healthy|rich|poor',
  adj:'tasty|raw|cooked|grilled|fresh|delayed|cancelled|direct',
  qty:'many|few|too much|more|less|enough|same|other'
 };
 for(var k in d)d[k].split('|').forEach(function(w){WC[w]=k});
 WC['ticket office']='svc';
})();
var TOPC={18:'adj',19:'verb',20:'color',4:'body',5:'place',6:'thing',7:'thing',8:'item',9:'food',10:'food',11:'thing',12:'thing',13:'place',16:'nature',17:'place',21:'person'};
var FRC='place svc amen area pro person thing item gadget fixture fix2 vehicle nature pet doc|thing item gadget food|place svc amen area pro|svc amen pro thing item gadget fixture info food money doc vehicle|place svc amen pro thing item gadget food money doc vehicle info|thing item gadget food money vehicle event amen|food item|food|food item|amen thing item gadget fixture info food money vehicle|place svc amen area fixture fix2 dev food nature pet thing item gadget pro event weather|thing item gadget food vehicle event|place svc amen|place svc amen area|gadget|thing item gadget doc money pet person|body|body|symptom|info abs|vehicle event|place svc amen area|weather|place svc amen pro person thing item gadget doc vehicle pet|adj adjg color|adj adjg color|adjg|adj adjg adjp color qty|adjp|adjp|verb|XX|XX|verb|verb|verb'.split('|').map(function(x){return x.split(' ')});
var XA={'map':[0,1,5,23],'folk art':[1],'menu':[0,5],'wine list':[0,5],'timetable':[0],'bill':[5],'receipt':[5],'reservation':[18],'ticket':[18],'insurance':[18],'passport':[18],'ID card':[18],'visa':[18],'prescription':[18],'room':[5,11],'apartment':[5,11],'hotel':[11],'hostel':[11],'campsite':[11],'car park':[11],'swimming pool':[11],'sauna':[11],'spa':[11],'thermal bath':[11],'massage':[11],'tour':[11],'breakfast':[20],'bicycle':[15],'car':[15],'scooter':[15],'lift':[14],'shower':[14],'safe':[14],'socket':[14],'heating':[14],'air conditioning':[14],'hot water':[14],'wifi':[14],'internet':[14],'ticket machine':[14],'bank machine (ATM)':[14],'toilet':[14],'door':[14],'light':[14],'app':[14],'screen':[14],'signal':[14],'seat':[10],'view':[10],'sea':[12],'beach':[12],'gate':[12]};
var XN={'room':[12,13],'bathroom':[12,13],'balcony':[12,13],'blood':[17],'hair':[17],'heart':[17],'sea':[],'platform':[12],'customs':[12]};
(function(){
 var add=function(list,i){list.split('|').forEach(function(w){XA[w]=(XA[w]||[]).concat(i)})};
 add('to go|to come|to eat|to drink|to sleep|to see|to look at|to wait|to sit|to stand|to rest|to swim|to walk|to pay|to open|to close|to call|to smoke|to take (a photo)|to try|to climb|to dance|to change|to pack|to carry|to wash|to visit|to ask|to leave',31);
 add('to eat|to drink|to sleep|to buy|to pay|to find|to rent|to book|to wash|to change|to swim|to dance|to sit|to rest|to smoke|to learn|to order|to climb|to call|to take (a photo)|to walk|to run|to reserve|to repair|to cook|to leave',32);
 add('ready|healthy',24);add('enough|same',25);add('same',24);
 XN['to understand']=(XN['to understand']||[]).concat(34);XN['to forget']=(XN['to forget']||[]).concat(34);
})();
function wcls(e){return WC[e.en]||TOPC[e.t]||'thing'}
function framesFor(e){
  var c=wcls(e),ad=XA[e.en]||[],no=XN[e.en]||[],out=[];
  FR.forEach(function(fr,i){
    var ok=(FRC[i]&&FRC[i].indexOf(c)>=0)||ad.indexOf(i)>=0;
    if(no.indexOf(i)>=0)ok=false;
    if(ok)out.push(fr);
  });
  return out;
}
var MIXX={'to be':1,'to have':1,'to need':1,'to want (to like)':1,'to know':1,'to be afraid':1,'to be late':1};
var NOUNS=E.filter(function(e){return e.k==='N'||(e.k==='W'&&(e.t===18||e.t===19||e.t===20||(e.t===9)||(e.t===6))&&!MIXX[e.en])});
var MX={w:null,q:'',t:-1,alt:-1};
function synOf(e){return SYN[e.en]||{h:[],e:[]}}
function synText(e){if(e.k!=='N'&&e.k!=='W')return '';if(synQ[e.i]===undefined){var s=synOf(e);synQ[e.i]=norm(s.h.join(' ')+' '+s.e.map(function(x){return x[0]+' '+x[1]}).join(' '))}return synQ[e.i]}
function clean(t){return t.replace(/\s*\([^)]*\)/g,'').trim()}
function mixWord(){
  if(MX.w===null){for(var i=0;i<NOUNS.length;i++){if(NOUNS[i].en==='toilet'){MX.w=NOUNS[i].i;break}}}
  return E[MX.w];
}
var PAIRS=[['két személy','two people'],['egy kávé','one coffee'],['egy sör','one beer'],['egy üveg víz','a bottle of water'],['hány óra?','what time?'],['mennyibe kerül?','how much?'],['ez mennyi?','how much is this?'],['túl drága','too expensive'],['van valami olcsóbb?','anything cheaper?'],['még egy','one more'],['nem értem','don’t understand'],['lassabban','slower, please'],['írja le','write it down'],['ugyanaz','the same'],['csak nézelődöm','just looking'],['kártyával','by card'],['készpénzzel','cash'],['fizethetek kártyával?','can I pay by card?'],['számla, kérem','bill, please'],['egy asztalt kérek két főre','a table for two'],['jobbra','to the right'],['balra','to the left'],['egyenesen','straight on'],['álljon meg itt','stop here'],['egy jegy','one ticket'],['két jegy','two tickets'],['oda-vissza','return ticket'],['egy éjszaka','one night'],['két éjszaka','two nights'],['foglalásom van','I have a booking'],['van wifi?','is there wifi?'],['mi a jelszó?','what’s the password?'],['hol a mosdó?','where is the toilet?'],['nyitva?','open?'],['zárva','closed'],['ma','today'],['holnap','tomorrow'],['most','now'],['később','later'],['kicsit','a little'],['sok','a lot'],['jég nélkül','no ice'],['csípős ne','not spicy'],['vegetáriánus vagyok','I’m vegetarian'],['allergiás vagyok','I’m allergic'],['köszönöm, nem','no, thanks'],['elveszett a telefonom','lost my phone'],['segítség!','help!'],['hívja a rendőrséget','call the police'],['hívjon mentőt','call an ambulance']];
function pairsHtml(){
  return '<details class="pairs"><summary>Kész szópárok · '+PAIRS.length+' gyakori rövid szerkezet</summary>'+PAIRS.map(function(p){
    return '<div class="pr"><div class="pt"><div class="pe">'+wrapW(p[1],'en')+'</div><div class="ph">'+esc(p[0])+'</div></div><button type="button" class="ib" data-act="sayt" data-s="'+esc(p[1])+'" aria-label="Hallgasd meg">'+ICON.say+'</button></div>';
  }).join('')+'</details>';
}
function viewMixer(){
  var f=LG().f,u=U[f];
  v.innerHTML='<h2>'+u.mixH+'</h2><p class="lead">'+u.mixP+'</p>'+
   '<div class="tools"><input type="search" id="mq" placeholder="'+esc(u.mixSearch)+'" value="'+esc(MX.q)+'" autocomplete="off">'+
   '<select id="mt" aria-label="'+u.allTopics+'"><option value="-1">'+u.allTopics+'</option>'+T.map(function(t,i){return '<option value="'+i+'">'+esc(t[f])+'</option>'}).join('')+'</select></div>'+
   '<div id="pick"></div><div class="wordgrid" id="wg"></div><div id="mres"></div>'+pairsHtml();
  $('#mt').value=String(MX.t);paintWords();paintFrames();
}
function rankWords(){
  var q0=norm(MX.q.trim()),q=q0,r;
  var run=function(){return NOUNS.filter(function(e){return (MX.t<0||e.t===MX.t)&&(!q||norm(e.en).indexOf(q)>=0||norm(e.hu).indexOf(q)>=0||(' '+synText(e)).indexOf(' '+q)>=0)})};
  r=run();
  for(var k=1;!r.length&&k<=3&&q0.length-k>=3;k++){q=q0.slice(0,q0.length-k);r=run()}
  MX.hint='';
  if(!r.length&&q0.length>=6){
    for(var i=3;i<=q0.length-3;i++){
      var pa=q0.slice(0,i),pb=q0.slice(i);
      var hb=NOUNS.filter(function(e){return (MX.t<0||e.t===MX.t)&&(norm(e.hu).indexOf(pb)===0||(' '+synText(e)).indexOf(' '+pb)>=0)});
      var ha=NOUNS.filter(function(e){return (MX.t<0||e.t===MX.t)&&norm(e.hu).indexOf(pa)===0});
      if(hb.length&&ha.length){
        hb.sort(function(x,y){return (norm(x.hu)===pb?0:1)-(norm(y.hu)===pb?0:1)});
        MX.hint=pa+' + '+pb;
        return hb.concat(ha.filter(function(e){return hb.indexOf(e)<0}));
      }
    }
  }
  if(!q)return r;
  var sc=function(e){var a=norm(clean(e.en)),b=norm(e.hu),sy=synText(e);
    if(a===q||b===q)return 0;
    if((' '+sy+' ').indexOf(' '+q+' ')>=0)return 1;
    if(a.indexOf(q)===0||b.indexOf(q)===0)return 2;
    return 3};
  return r.map(function(e,n){return [sc(e),n,e]}).sort(function(x,y){return x[0]-y[0]||x[1]-y[1]}).map(function(x){return x[2]});
}
function paintWords(){
  var f=LG().f,q=norm(MX.q.trim());
  var r=rankWords();var hintH=MX.hint?'<p class="hint" style="flex-basis:100%;margin:0">Összetett szó, részei: '+esc(MX.hint)+'</p>':'';
  var cur=mixWord().i;
  $('#wg').innerHTML=hintH+(r.length?r.slice(0,120).map(function(e){return '<button type="button" class="chip'+(e.i===cur?' sel':'')+'" data-act="pw" data-i="'+e.i+'">'+esc(e[f])+'</button>'}).join(''):'<div class="empty">'+U[f].none+'</div>');
}
function paintFrames(){
  var L=LG(),u=U[L.f];
  if(MX.none){$('#pick').innerHTML='<div class="picked"><div class="big">?</div><div>Nincs ilyen szó a szótárban: „'+esc(MX.q)+'”. Próbálj rövidebb vagy más szót.</div></div>';$('#mres').innerHTML='';return}
  var e=mixWord(),sy=synOf(e);
  var alt=(MX.alt>=0&&sy.e[MX.alt])?sy.e[MX.alt]:null;
  var word=alt?clean(alt[0].replace(/^to /,'')):clean(e[L.t]).replace(/^to /,'');
  var glossW=alt?alt[1]:clean(e[L.f]);
  var ph='<div class="picked"><div class="big">'+esc(clean(e[L.t]))+'</div><div>'+esc(clean(e[L.f]))+'</div></div>';
  var chipsE='<button type="button" class="chip" data-act="alt" data-i="-1" aria-pressed="'+(!alt)+'">'+esc(clean(e[L.t]))+'<small> · '+esc(clean(e[L.f]))+'</small></button>'+
    sy.e.map(function(x,n){return '<button type="button" class="chip" data-act="alt" data-i="'+n+'" aria-pressed="'+(MX.alt===n)+'">'+esc(x[0])+'<small> · '+esc(x[1])+'</small></button>'}).join('');
  ph+='<div class="syn"><h3>'+u.synEn+'</h3><div class="chips wrap">'+chipsE+'</div></div>';
  if(sy.h.length)ph+='<div class="syn"><h3>'+u.synHu+'</h3><div class="chips wrap">'+sy.h.map(function(h){return '<button type="button" class="chip soft" data-act="hsyn" data-s="'+esc(h)+'" data-e="'+esc(clean(e[L.t]))+'">'+esc(h)+'</button>'}).join('')+'</div></div>';
  $('#pick').innerHTML=ph;
  var h='';
  framesFor(e).forEach(function(fr){
    var tpl=fr.t[L.t],i=tpl.indexOf('{w}'),pre=tpl.slice(0,i),suf=tpl.slice(i+3),w2=word;
    if(!pre)w2=cap(w2);
    var phrase=pre+w2+suf,gl=fr.g[L.f].replace('{w}',glossW);
    var html=wrapW(pre,L.t)+'<span class="w" data-l="'+L.t+'" data-g="'+esc(glossW)+'">'+esc(w2)+'</span>'+wrapW(suf,L.t);
    h+='<div class="frame"><div class="lab">'+esc(fr.l[L.f])+'</div><div></div>'+
     '<div><div class="to">'+html+'</div>'+(L.t==='hu'?'<div class="pron">'+u.sound+': '+esc(respell(phrase))+'</div>':'')+'<div class="from">'+u.gloss+': '+esc(gl)+'</div></div>'+
     '<div class="acts"><button type="button" class="ib" data-act="sayt" data-s="'+esc(phrase)+'" aria-label="'+u.say+'">'+ICON.say+'</button></div></div>';
  });
  $('#mres').innerHTML=h;
}
function showPopHtml(anchor,html){
  hidePop();
  pop=document.createElement('div');pop.className='pop';pop.setAttribute('role','dialog');pop.innerHTML=html;
  document.body.appendChild(pop);
  var rc=anchor.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight,vw=document.documentElement.clientWidth,vh=window.innerHeight;
  var left=Math.max(8,Math.min(rc.left+rc.width/2-pw/2,vw-pw-8)),top=rc.top-ph-6;
  if(top<8)top=rc.bottom+6;
  if(top+ph>vh-8)top=Math.max(8,vh-ph-8);
  pop.style.left=left+'px';pop.style.top=top+'px';
}

