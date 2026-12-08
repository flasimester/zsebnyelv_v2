/* ---------- Hungarian respelling (approximate English-style sound) ---------- */
var VOW={'a':'aw','á':'ah','e':'eh','é':'ay','i':'ih','í':'ee','o':'oh','ó':'oh','ö':'ur','ő':'ur','u':'oo','ú':'oo','ü':'ew','ű':'ew'};
var MULTI=[['dzs','j'],['ccs','ch'],['ggy','dy'],['lly','y'],['nny','ny'],['ssz','ss'],['tty','ty'],['zzs','zh'],['dz','dz'],['cs','ch'],['gy','dy'],['ly','y'],['ny','ny'],['sz','s'],['ty','ty'],['zs','zh']];
var UNSTR={a:1,az:1,'és':1,is:1,de:1,vagy:1,hogy:1,egy:1,van:1,ez:1,mi:1};
var SING={'c':'ts','s':'sh','j':'y','w':'v','q':'k','x':'ks','y':'i'};
function respellWord(w){
  var toks=[],i=0,k,hit;
  while(i<w.length){
    var ch=w[i];
    if(VOW[ch]){toks.push([VOW[ch],1]);i++;continue}
    hit=false;
    for(k=0;k<MULTI.length;k++){if(w.indexOf(MULTI[k][0],i)===i){toks.push([MULTI[k][1],0]);i+=MULTI[k][0].length;hit=true;break}}
    if(hit)continue;
    if(w[i+1]===ch)i++;
    toks.push([SING[ch]||ch,0]);i++;
  }
  var v=[];toks.forEach(function(t,n){if(t[1])v.push(n)});
  if(!v.length)return toks.map(function(t){return t[0]}).join('');
  var cuts=[];
  for(var n=1;n<v.length;n++){var a=v[n-1],b=v[n],c=b-a-1;cuts.push(c===0?b:(c===1?a+1:a+2))}
  var out=[],st=0;cuts.forEach(function(c){out.push(toks.slice(st,c));st=c});out.push(toks.slice(st));
  var s=out.map(function(g){return g.map(function(t){return t[0]}).join('')});
  if(!(s.length===1&&UNSTR[w]))s[0]=s[0].toUpperCase();return s.join('-');
}
function respell(text){return text.replace(/[\p{L}]+/gu,function(w){return respellWord(w.toLowerCase())})}

