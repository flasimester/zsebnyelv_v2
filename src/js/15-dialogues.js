/* ---------- mini dialogues ---------- */
var DLG=JSON.parse($('#dlg').textContent);
var DS={id:'',hide:false,open:{}};
function viewDialogs(){
  var h='<h2>Párbeszédek</h2><p class="lead">Rövid, valós helyzetek: te vagy a jobb oldali buborék. Koppints egy szóra a fordításért, vagy hallgasd meg a sort.</p><div class="chips wrap">';
  DLG.forEach(function(d){h+='<button type="button" class="chip" data-act="dlg" data-v="'+d.id+'" aria-pressed="'+(DS.id===d.id)+'">'+esc(d.hu)+'</button>'});
  h+='</div><div id="dbody"></div>';
  v.innerHTML=h;paintDialog();
}
function paintDialog(){
  var b=$('#dbody');if(!b)return;
  var d=DLG.filter(function(x){return x.id===DS.id})[0];
  if(!d){b.innerHTML='<div class="empty">Válassz egy helyzetet fent.</div>';return}
  var h='<div class="row dtools"><label class="sw"><input type="checkbox" id="dhide"'+(DS.hide?' checked':'')+'> Angol elrejtése (koppints a felfedéshez)</label>'+
        (CAN_SPEAK?'<button type="button" class="btn sec" data-act="dplay">'+ICON.say+' Az egész párbeszéd</button>':'')+'</div><div class="dlg">';
  d.lines.forEach(function(l,i){
    var me=l[0]==='me',hidden=DS.hide&&!DS.open[d.id+i];
    h+='<div class="bub '+(me?'me':'them')+'"><div class="bwho">'+(me?'Te':'Ő')+'</div>'+
       '<div class="ben'+(hidden?' veil':'')+'" data-act="dreveal" data-i="'+i+'">'+(hidden?'<span class="blur">'+esc(l[1])+'</span>':wrapW(l[1],'en'))+'</div>'+
       '<div class="bhu">'+esc(l[2])+'</div>'+
       (hidden?'':'<div class="bpr"><span class="ipa">'+esc(ipaEn(l[1]))+'</span><span class="rsp">('+esc(pronEn(l[1]))+')</span></div>')+
       '<div class="bact"><button type="button" class="ib sm" data-act="sayt" data-l="en-GB" data-s="'+esc(l[1])+'" aria-label="Hallgasd meg">'+ICON.say+'</button>'+
       (me?'<button type="button" class="ib sm" data-act="dshow" data-i="'+i+'" aria-label="Mutasd meg">'+ICON.show+'</button>':'')+'</div></div>';
  });
  b.innerHTML=h+'</div>';
}
function speakSeq(lines,i){
  if(i>=lines.length||!DS.playing)return;
  try{
    var u=new SpeechSynthesisUtterance(lines[i][1]);u.lang='en-GB';u.rate=.85;
    var vs=speechSynthesis.getVoices();for(var k=0;k<vs.length;k++){if(vs[k].lang.toLowerCase().indexOf('en')===0){u.voice=vs[k];break}}
    u.pitch=lines[i][0]==='me'?1.1:.9;
    u.onend=function(){setTimeout(function(){speakSeq(lines,i+1)},350)};
    u.onerror=function(){DS.playing=false};
    speechSynthesis.speak(u);
  }catch(e){DS.playing=false}
}
