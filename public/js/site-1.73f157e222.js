
/* baixa o vídeo da intro já no primeiro instante, em paralelo com o resto da página */
function startIntroFetch(src){var I={src:src,chunks:[],done:false,err:false,subs:[]},n=function(){for(var i=0;i<I.subs.length;i++)try{I.subs[i]()}catch(e){}};
  try{fetch(src).then(function(r){if(!r.ok||!r.body)throw 0;var rd=r.body.getReader();(function p(){rd.read().then(function(x){if(x.done){I.done=true;n();return}I.chunks.push(x.value);n();p()}).catch(function(){I.err=true;n()})})()}).catch(function(){I.err=true;n()})}catch(e){I.err=true}
  return I;}
window.__intro=(window.VideoDecoder&&!matchMedia('(prefers-reduced-motion:reduce)').matches)?startIntroFetch(innerWidth/innerHeight<.65?'intro/op-mobile.mp4':'intro/op-desktop.mp4'):null;
