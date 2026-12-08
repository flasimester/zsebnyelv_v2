/* ---------- numbers, prices, times ---------- */
var ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
var TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function numWords(n){
  if(n<20)return ONES[n];
  if(n<100)return TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
  if(n<1000)return ONES[Math.floor(n/100)]+' hundred'+(n%100?' and '+numWords(n%100):'');
  if(n<1000000){var r=n%1000;return numWords(Math.floor(n/1000))+' thousand'+(r?(r<100?' and ':' ')+numWords(r):'')}
  return numWords(Math.floor(n/1000000))+' million'+(n%1000000?' '+numWords(n%1000000):'');
}
function fmtNum(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function timeWords(h,m,style){
  var H=function(x){x=x%12;return x===0?'twelve':ONES[x]};
  if(style==='digital'){
    if(m===0)return h===0?'zero hundred':(h<10?'oh '+ONES[h]+' hundred':numWords(h)+' hundred');
    return (h===0?'zero':(h<10?'oh '+ONES[h]:numWords(h)))+' '+(m<10?'oh '+ONES[m]:numWords(m));
  }
  if(m===0)return H(h)+' o\'clock';
  if(m===15)return 'quarter past '+H(h);
  if(m===30)return 'half past '+H(h);
  if(m===45)return 'quarter to '+H(h+1);
  return m<30?numWords(m)+' past '+H(h):numWords(60-m)+' to '+H(h+1);
}
function pad2(x){return (x<10?'0':'')+x}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function nmMake(mode){
  var ans,txt,label;
  if(mode==='num'){
    var r=Math.random();
    ans=r<.4?ri(11,99):(r<.8?ri(100,999):ri(1000,20000));
    if(ans>=1000&&ans%10)ans=Math.round(ans/10)*10;
    txt=numWords(ans);label=fmtNum(ans);
    var ds=[ans+10,ans-10,ans+1,ans-1,ans*10,Math.floor(ans/10)||ans+2,+String(ans).split('').reverse().join('')];
    if(ans>=13&&ans<=19)ds.unshift(ans*10-ans%10*10+ (ans%10)*10);
    return nmOpts(ans,txt,label,ds,function(x){return fmtNum(x)});
  }
  if(mode==='price'){
    if(Math.random()<.7){
      ans=ri(1,80)*50+(Math.random()<.4?0:ri(0,19)*50);if(ans<100)ans=100+ans;
      txt=numWords(ans)+' forints';label=fmtNum(ans)+' Ft';
      return nmOpts(ans,txt,label,[ans+500,ans-500,ans+100,ans-100,ans*10,Math.round(ans/10),ans+50,ans-50],function(x){return fmtNum(x)+' Ft'});
    }
    var e=ri(1,99),c=Math.random()<.5?0:50;ans=e*100+c;
    txt=numWords(e)+' euros'+(c?' fifty':'');label='€'+e+(c?'.50':'');
    return nmOpts(ans,txt,label,[ans+100,ans-100,ans+10*100,ans+50,ans-50,(e<=19?e*10:Math.floor(e/10))*100+c],function(x){return '€'+Math.floor(x/100)+(x%100?'.50':'')});
  }
  // time
  var hh=ri(0,23),mm=[0,5,10,15,20,25,30,35,40,45,50,55][ri(0,11)],digital=Math.random()<.4;
  if(!digital){hh=ri(1,12)}
  ans=hh*100+mm;txt=timeWords(hh,mm,digital?'digital':'clock');label=pad2(hh)+':'+pad2(mm);
  var dm=[hh*100+(mm===30?45:30),((hh+1)%24)*100+mm,((hh+11)%24)*100+mm,hh*100+(mm===15?45:15),hh*100+(mm+5)%60,digital?((hh+12)%24)*100+mm:hh*100+(mm+10)%60];
  return nmOpts(ans,txt,label,dm,function(x){return pad2(Math.floor(x/100))+':'+pad2(x%100)});
}
function nmOpts(ans,txt,label,ds,fmt){
  var seen={},opts=[ans];seen[ans]=1;
  ds.sort(function(){return Math.random()-.5}).forEach(function(x){if(opts.length<4&&x>0&&!seen[x]&&isFinite(x)){seen[x]=1;opts.push(x)}});
  var g=1;while(opts.length<4){var x=ans+g*7;if(x>0&&!seen[x]){seen[x]=1;opts.push(x)}g++}
  opts.sort(function(){return Math.random()-.5});
  return {ans:ans,txt:txt,label:label,opts:opts.map(function(x){return {v:x,t:fmt(x)}}),done:false,pick:null};
}
var NM={mode:'num',q:null,n:0,ok:0,total:10,show:false};
function nmNext(){NM.q=nmMake(NM.mode);NM.show=!CAN_SPEAK;paintNums(true)}
function viewNums(){
  NM.n=0;NM.ok=0;NM.q=nmMake(NM.mode);NM.show=!CAN_SPEAK;
  v.innerHTML='<h2>Számok, árak, idő</h2><p class="lead">Hallgasd meg a számot angolul, és válaszd ki, mit hallottál. Ezen buknak el a legtöbben utazás közben.</p>'+
   '<div class="chips"><button type="button" class="chip" data-act="nmmode" data-v="num">Számok</button><button type="button" class="chip" data-act="nmmode" data-v="price">Árak</button><button type="button" class="chip" data-act="nmmode" data-v="time">Idő</button></div><div id="nbody"></div>';
  paintNums(true);
}
function paintNums(auto){
  var b=$('#nbody');if(!b)return;
  [].forEach.call(document.querySelectorAll('[data-act=nmmode]'),function(c){c.setAttribute('aria-pressed',c.dataset.v===NM.mode)});
  if(NM.n>=NM.total){
    b.innerHTML='<div class="q"><div class="prompt">'+NM.ok+' / '+NM.total+'</div><p>'+(NM.ok>=9?'Kiváló, készen állsz a piacra.':(NM.ok>=6?'Jó úton vagy, gyakorolj még egy kört.':'Hallgasd meg többször, és próbáld újra.'))+'</p><button type="button" class="btn big" data-act="nmnew">Új kör</button></div>';return;
  }
  var q=NM.q,h='<div class="q"><div class="prog">'+(NM.n+1)+' / '+NM.total+' · '+NM.ok+' helyes</div>'+
   '<div class="nmlisten">'+(CAN_SPEAK?'<button type="button" class="btn big" data-act="nmsay"><small>Hallgasd meg</small>Mit hallasz?</button>':'')+
   (NM.show||q.done?'<div class="prompt nmtxt">'+esc(q.txt)+'</div>'+pronBlock(q.txt):(CAN_SPEAK?'<button type="button" class="btn sec nmshow" data-act="nmshow">Szöveg megmutatása</button>':''))+
   '</div><div class="opts nmopts">';
  q.opts.forEach(function(o,i){
    var cls='opt nmo';if(q.done){if(o.v===q.ans)cls+=' ok';else if(q.pick===i)cls+=' no'}
    h+='<button type="button" class="'+cls+'" data-act="nmpick" data-i="'+i+'"'+(q.done?' disabled':'')+'>'+esc(o.t)+'</button>';
  });
  h+='</div>';
  if(q.done)h+='<button type="button" class="btn big" data-act="nmnext">'+(NM.n+1>=NM.total?'Eredmény':'Tovább')+'</button>';
  b.innerHTML=h+'</div>';
  if(auto&&CAN_SPEAK&&!q.done)speak(q.txt,'en-GB');
}
