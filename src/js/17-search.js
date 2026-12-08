/* ---------- Hungarian-aware search ----------
   Every typed word must match; Hungarian endings are tolerated ("kávét" finds "kávé", "szobát" finds "szoba"). */
function qTokens(q){return norm(q).split(/\s+/).filter(Boolean)}
function hayOf(e){return ' '+norm(strip(e.en))+' '+norm(strip(e.hu))+' '+synText(e)+' '}
function qmatch(hay,toks){
  for(var i=0;i<toks.length;i++){
    var t=toks[i];
    if(hay.indexOf(t)>=0)continue;
    var ok=false;
    if(t.length>=4){
      for(var cut=1;cut<=3&&!ok;cut++){
        var s=t.slice(0,t.length-cut);
        if(s.length>=4&&hay.indexOf(' '+s)>=0)ok=true;
      }
    }
    if(!ok)return false;
  }
  return true;
}
