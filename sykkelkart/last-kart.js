(function(){
'use strict';
const mount=document.getElementById('femund-sykkelkart');
if(!mount||mount.dataset.loading==='true'||mount.querySelector('#fe-cycle-map'))return;
const src=document.currentScript?.src;
const base=new URL(mount.dataset.base||'.',src||'https://raw.githubusercontent.com/sihoe/femundengerdal/main/sykkelkart/');
const script=document.createElement('script');
script.src=new URL('sykkelkart-20261130-13.js',base).href;
script.onerror=()=>{mount.textContent='Kartet kunne ikke lastes. Prøv å laste siden på nytt.';};
document.head.append(script);
})();
