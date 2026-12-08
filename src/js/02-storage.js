/* ---------- storage ---------- */
var ST={dir:'hu2en',kw:true,saved:{},learn:{xp:0,streak:0,last:'',goal:20,today:{d:'',ids:{}}},prog:{en2hu:{box:{},done:{},stat:{}},hu2en:{box:{},done:{},stat:{}}}};
try{var s0=JSON.parse(localStorage.getItem('zsebnyelv-v1')||'null');if(s0){ST.kw=true;ST.saved=s0.saved||{};if(s0.learn)ST.learn=Object.assign(ST.learn,s0.learn);if(s0.prog){['en2hu','hu2en'].forEach(function(k){if(s0.prog[k])ST.prog[k]={box:s0.prog[k].box||{},done:s0.prog[k].done||{},stat:s0.prog[k].stat||{}}})}}}catch(e){}
function save(){try{localStorage.setItem('zsebnyelv-v1',JSON.stringify(ST))}catch(e){}}
function LG(){return ST.dir==='en2hu'?{f:'en',t:'hu'}:{f:'hu',t:'en'}}

