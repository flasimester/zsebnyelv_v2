/* ---------- dictionary ---------- */
var DI={q:'',kind:'',ch:'',page:1},DSORT=null;
function dKey(e){return norm(strip(e.hu)).replace(/^[^a-z0-9]+/,'')}
function dLetter(e){var k=dKey(e).charAt(0).toUpperCase();return /[A-Z]/.test(k)?k:'#'}
function dAll(){
  if(!DSORT)DSORT=E.slice().sort(function(a,b){var x=dKey(a),y=dKey(b);return x<y?-1:x>y?1:(a.k<b.k?-1:a.k>b.k?1:0)});
  return DSORT;
}
function dFiltered(){
  var qt=qTokens(DI.q);
  return dAll().filter(function(e){
    if(DI.kind==='P'&&e.k!=='P')return false;
    if(DI.kind==='W'&&e.k==='P')return false;
    if(DI.ch&&dLetter(e)!==DI.ch)return false;
    if(qt.length&&!qmatch(hayOf(e),qt))return false;
    return true;
  });
}
function viewDict(){
  v.innerHTML='<h2>Szótár</h2><p class="lead">Az összes szó és mondat egy helyen, magyarról angolra, betűrendben. Bármelyik szóra koppintva megkapod a fordítását.</p>'+
   '<div class="tools"><input type="search" id="dq" placeholder="Keresés magyarul vagy angolul…" value="'+esc(DI.q)+'" autocomplete="off">'+
   '<div class="row"><select id="dk" aria-label="Típus"><option value="">Szavak és mondatok</option><option value="W">Csak szavak</option><option value="P">Csak mondatok</option></select></div>'+
   '<div class="chips wrap" id="dchips"></div></div><div class="count" id="dcnt"></div><div id="dlist"></div><button type="button" class="btn sec more" id="dmore" data-act="dmore" hidden>Még több</button>';
  $('#dk').value=DI.kind;paintDChips();paintDict();
}
function paintDChips(){
  var all=dAll().filter(function(e){return !DI.kind||(DI.kind==='P'?e.k==='P':e.k!=='P')}),seen={},ls=[];
  all.forEach(function(e){var l=dLetter(e);if(!seen[l]){seen[l]=1;ls.push(l)}});
  $('#dchips').innerHTML='<button type="button" class="chip" data-act="dl" data-v="" aria-pressed="'+(!DI.ch)+'">Mind</button>'+ls.map(function(l){return '<button type="button" class="chip" data-act="dl" data-v="'+l+'" aria-pressed="'+(DI.ch===l)+'">'+l+'</button>'}).join('');
}
var RAWDROP=/^(a|an|the|do|does|did|is|are|am|was|were|be|been|i|you|we|they|he|she|it|i'm|i'd|i'll|i've|you're|you'd|you'll|you've|we're|we'd|we'll|we've|they're|he's|she's|it's|that's|there's|can|could|would|will|shall|may|should|might|must|to)$/i;
var RAWNEG=/^(don't|doesn't|didn't|can't|cannot|won't|isn't|aren't|wasn't|weren't|couldn't|wouldn't|shouldn't|haven't|hasn't)$/i;
var RAWWH={"what's":'what',"where's":'where',"who's":'who',"how's":'how',"when's":'when',"which's":'which'};
var RAWPROP=/^(English|Hungarian|Hungary|Budapest|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|Danube|Christmas|Easter|Wi-?Fi|OK|WC|ATM|I)$/;
function capW(w){return w.charAt(0).toUpperCase()+w.slice(1)}
function rawEnOf(en){
  var t=en.replace(/\s*\([^)]*\)/g,'').split(' / ')[0],out=[],kws=[];
  var toks=t.match(/\*[^*]+\*|\S+/g)||[];
  var items=[];
  toks.forEach(function(x){
    if(x.charAt(0)==='*'){x.slice(1,-1).split(/\s+/).forEach(function(y){items.push({w:y,k:1})})}
    else items.push({w:x,k:0});
  });
  var endP='';
  var last=items[items.length-1];
  if(last){var m=last.w.match(/[?!]+$/);if(m)endP=m[0].charAt(0)}
  items.forEach(function(it,i){
    var w=it.w.replace(/[.,;:]+$/,'').replace(/^[„"“]|[”"]$/g,'');
    var core=w.replace(/[?!]+$/,'');
    if(!core)return;
    if(it.k)kws.push(core);
    var lc=core.toLowerCase();
    if(!it.k){
      if(RAWWH[lc]){out.push({w:RAWWH[lc],k:0});return}
      if(RAWNEG.test(lc)){out.push({w:'no',k:0});return}
      if(lc==='you'&&i===items.length-1&&i>0&&/^(and|are)$/i.test(items[i-1].w)){out.push({w:'you',k:0,y:1});return}
      if(RAWDROP.test(core)&&!(i===0&&/^(can|will|do|would)$/i.test(core)&&0))return;
      if(core==='…'||core==='...'){out.push({w:'…',k:0});return}
    }
    out.push({w:core,k:it.k});
  });
  if(!out.length)return kws.map(capW).join(' ');
  var yk=out.some(function(o){return o.y});
  if(yk&&out[0]&&out[0].w.toLowerCase()==='how')out[0].k=1;
  var res=out.map(function(o){
    if(o.k)return RAWPROP.test(o.w)?o.w:capW(o.w);
    if(RAWPROP.test(o.w))return o.w;
    return o.w.toLowerCase();
  }).join(' ');
  return res+endP;
}
function rawHuOf(hu){
  var t=hu.replace(/\s*\([^)]*\)/g,'');
  var hasK=t.indexOf('*')>=0;
  var toks=[];
  (t.match(/\*[^*]+\*|\S+/g)||[]).forEach(function(x){
    if(x.charAt(0)==='*')x.slice(1,-1).split(/\s+/).forEach(function(y){toks.push({w:y,k:1})});
    else toks.push({w:x,k:0});
  });
  var endP='',last=toks[toks.length-1];
  if(last){var m=last.w.match(/[?!]+$/);if(m)endP=m[0].charAt(0)}
  var out=[];
  toks.forEach(function(it){
    var w=it.w.replace(/[.,;:]+$/,'').replace(/[?!]+$/,'');
    if(!w)return;
    if(/^(a|az|egy)$/i.test(w)&&!it.k)return;
    out.push({w:w,k:it.k});
  });
  if(!out.length)return '';
  if(!hasK)out[out.length-1].k=1;
  return out.map(function(o){var lw=o.w.toLowerCase();return o.k?capW(lw):lw}).join(' ')+endP;
}
function rawOf(e){
  if(e.k!=='P')return null;
  var en=rawEnOf(e.en),hu=rawHuOf(e.hu);
  return {en:en,hu:hu};
}
function paintDict(){
  var r=dFiltered(),n=DI.page*150,last='',h='';
  $('#dcnt').textContent=r.length+' tétel';
  r.slice(0,n).forEach(function(e){
    var l=dLetter(e);
    if(!DI.q.trim()&&l!==last){last=l;h+='<div class="dlet">'+l+'</div>'}
    h+='<div class="dr"><div class="dh">'+wrapW(strip(e.hu),'hu')+(e.k==='P'?' <span class="dtag">mondat</span>':'')+'</div><div class="de">'+wrapW(strip(e.en),'en')+''+pronBlock(e.en,'sm')+'</div><button type="button" class="ib sm" data-act="sayt" data-l="en-GB" data-s="'+esc(strip(e.en))+'" aria-label="Hallgasd meg">'+ICON.say+'</button>';
    var rw=rawOf(e);
    if(rw&&rw.en&&rw.en.toLowerCase()!==strip(e.en).toLowerCase().replace(/[.,]/g,''))h+='<div class="dn"><span class="dnt"><span class="dnl">Nyersen</span> '+(rw.hu?'<span class="dnh">'+esc(rw.hu)+'</span> → ':'')+'<b>'+wrapW(rw.en,'en')+'</b></span><button type="button" class="ib sm" data-act="sayt" data-l="en-GB" data-s="'+esc(rw.en)+'" aria-label="Hallgasd meg">'+ICON.say+'</button></div>';
    h+='</div>';
  });
  $('#dlist').innerHTML=h||'<div class="empty">Nincs találat.</div>';
  $('#dmore').hidden=r.length<=n;
}

