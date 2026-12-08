/* ---------- routing ---------- */
var TABS=['phrases','mixer','learn','dict','guide','dialogs','nums','sos'];
var TICON={learn:'<svg viewBox="0 0 24 24"><path d="M12 3l2.4 5 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 18l.9-5.4L4.2 8.8l5.4-.8z"/></svg>',dict:'<svg viewBox="0 0 24 24"><path d="M5 4.5A1.5 1.5 0 016.5 3H19v15H6.5A1.5 1.5 0 005 19.5zM5 19.5A1.5 1.5 0 006.5 21H19v-3"/><path d="M9 7.5h6"/></svg>',guide:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'};
var MAINT=[['learn',2],['dict',3],['guide',4]],SUBT=[['dict',3],['phrases',0],['mixer',1],['dialogs','Párbeszédek'],['nums','Számok'],['sos','SOS']];
var tab='learn';
var v=$('#view');
function curTab(){var h=location.hash.replace('#','');return TABS.indexOf(h)>=0?h:'learn'}
function go(t){if(location.hash==='#'+t)render();else location.hash=t}

function chrome(){
  var f=LG().f,u=U[f];
  $('#tag').textContent=u.tag;
  var inDict=SUBT.some(function(m){return m[0]===tab});
  $('#tabs').innerHTML=MAINT.map(function(m){return '<button type="button" data-tab="'+m[0]+'"'+((m[0]===tab||(m[0]==='dict'&&inDict))?' aria-current="page"':'')+'>'+TICON[m[0]]+'<span>'+u.tabs[m[1]]+'</span></button>'}).join('');
  var sb=$('#subtabs');sb.hidden=!inDict;
  sb.innerHTML=inDict?SUBT.map(function(m){return '<button type="button" data-tab="'+m[0]+'"'+(m[0]===tab?' aria-current="page"':'')+'>'+(typeof m[1]==='number'?u.tabs[m[1]]:m[1])+'</button>'}).join(''):'';
  document.documentElement.lang=f;
}
function render(){
  tab=curTab();chrome();document.body.classList.remove('insess');SS=SS&&tab==='learn'?SS:null;
  if(tab==='phrases')viewPhrases();else if(tab==='mixer')viewMixer();else if(tab==='learn')viewLearn();else if(tab==='dict')viewDict();else if(tab==='dialogs')viewDialogs();else if(tab==='nums')viewNums();else if(tab==='sos')viewSos();else viewGuide();
}

