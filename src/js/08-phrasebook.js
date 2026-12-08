/* ---------- phrasebook ---------- */
var PH={q:'',topic:-1,lvl:0,kind:'',saved:false,page:1};
function topicChips(sel,prefix){
  var f=LG().f,u=U[f];
  var h='<button type="button" class="chip" data-act="'+prefix+'" data-v="-1" aria-pressed="'+(sel===-1)+'">'+u.allTopics+'</button>';
  T.forEach(function(t,i){h+='<button type="button" class="chip" data-act="'+prefix+'" data-v="'+i+'" aria-pressed="'+(sel===i)+'">'+esc(t[f])+'</button>'});
  return h;
}
function viewPhrases(){
  var f=LG().f,u=U[f];
  v.innerHTML='<div class="tools">'+
   '<input type="search" id="q" placeholder="'+esc(u.search)+'" value="'+esc(PH.q)+'" autocomplete="off">'+
   '<div class="row"><select id="kind" aria-label="'+u.kindAll+'"><option value="">'+u.kindAll+'</option><option value="P">'+u.phr+'</option><option value="W">'+u.wrd+'</option></select>'+
   '<select id="lvl" aria-label="'+u.lvl+'"><option value="0">'+u.lvlAll+'</option>'+u.lv.map(function(n,i){return '<option value="'+(i+1)+'">'+u.lvl+' '+(i+1)+': '+n+'</option>'}).join('')+'</select></div>'+
   '<div class="chips" id="chips"></div></div>'+
   '<p class="hint" id="kwhint"></p><div class="count" id="cnt"></div><div id="list"></div><button type="button" class="btn sec more" id="more" hidden>'+u.more+'</button>';
  $('#kind').value=PH.kind;$('#lvl').value=String(PH.lvl);
  paintChips();paintList();
}
function paintChips(){var c=$('#chips');if(c)c.innerHTML=topicChips(PH.topic,'pt')}
function filtered(){
  var q=norm(PH.q.trim()),qt=qTokens(PH.q);
  var r=E.filter(function(e){
    if(PH.topic>=0&&e.t!==PH.topic)return false;
    if(PH.lvl&&e.l!==PH.lvl)return false;
    if(PH.kind==='P'&&e.k!=='P')return false;
    if(PH.kind==='W'&&e.k==='P')return false;
    if(PH.saved&&!ST.saved[e.id])return false;
    if(qt.length&&!qmatch(hayOf(e),qt))return false;
    return true;
  });
  if(q){r=r.map(function(e,n){var a=norm(e.en),b=norm(e.hu);var sc=(a.indexOf(q)===0||b.indexOf(q)===0||a.indexOf(' '+q)>=0||b.indexOf(' '+q)>=0)?0:1;return [sc,n,e]}).sort(function(x,y){return x[0]-y[0]||x[1]-y[1]}).map(function(x){return x[2]})}
  else if(PH.topic<0){r=r.map(function(e,n){return [e.l,n,e]}).sort(function(x,y){return x[0]-y[0]||x[1]-y[1]}).map(function(x){return x[2]})}
  return r;
}
function card(e){
  var L=LG(),F=e[L.f],Tt=e[L.t],kws=kwList(Tt),only=false;
  var main='<div class="to">'+hlw(Tt,L.t)+'</div>';
  var pr=L.t==='hu'?'<div class="pron">'+U[L.f].sound+': '+esc(respell(only?kws.join(', '):strip(Tt)))+'</div>':pronBlock(only?kws.join(', '):Tt);
  var note=(L.f==='en'&&e.n)?'<div class="note">'+esc(e.n)+'</div>':'';
  return '<article class="card" data-i="'+e.i+'"><div class="txt"><div class="from">'+hlw(F,L.f)+'</div>'+main+pr+note+'</div>'+
   '<div class="acts"><button type="button" class="ib" data-act="say" data-i="'+e.i+'" aria-label="'+U[L.f].say+'">'+ICON.say+'</button>'+
   '<button type="button" class="ib" data-act="star" data-i="'+e.i+'" aria-pressed="'+(!!ST.saved[e.id])+'" aria-label="'+U[L.f].save+'">'+ICON.star+'</button></div></article>';
}
function paintList(){
  var f=LG().f,u=U[f],r=filtered(),n=PH.page*60;
  $('#cnt').textContent=r.length+' '+u.n;
  $('#kwhint').hidden=true;
  $('#list').innerHTML=r.length?r.slice(0,n).map(card).join(''):'<div class="empty">'+u.none+'</div>';
  $('#more').hidden=r.length<=n;
}

