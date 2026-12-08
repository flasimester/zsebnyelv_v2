/* ---------- English pronunciation for Hungarian readers ----------
   Hand-written respelling in Hungarian spelling (data/pron.json). CAPITALS = stressed syllable. */
var PRON=JSON.parse($('#pron').textContent);
function pronEn(text){
  var t=strip(String(text)).replace(/\s*\([^)]*\)/g,'').split(' / ')[0];
  return t.replace(/[A-Za-z]+(?:['’][A-Za-z]+)*/g,function(w){
    var k=w.toLowerCase().replace(/’/g,"'");
    return PRON[k]||k;
  }).replace(/\s+/g,' ').trim();
}
var IPA=JSON.parse($('#ipa').textContent);
/* standard phonetic transcription (IPA, British), e.g. /ˈtɪkɪt/ */
function ipaEn(text){
  var t=strip(String(text)).replace(/\s*\([^)]*\)/g,'').split(' / ')[0];
  var r=t.replace(/[A-Za-z]+(?:['’][A-Za-z]+)*/g,function(w){
    var k=w.toLowerCase().replace(/’/g,"'");
    return IPA[k]||k;
  }).replace(/\s+/g,' ').trim();
  return '/'+r+'/';
}
/* two lines: the standard IPA first, my Hungarian-style respelling below it in brackets */
function pronBlock(text,cls){
  return '<div class="pron '+(cls||'')+'"><span class="ipa">'+esc(ipaEn(text))+'</span><span class="rsp">('+esc(pronEn(text))+')</span></div>';
}
