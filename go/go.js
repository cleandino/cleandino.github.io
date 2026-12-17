(function(){
  var key=document.documentElement.getAttribute('data-app'), app=(window.GO_APPS||{})[key], cfg=window.GO_CONFIG||{};
  if(!app) return;
  var p=new URLSearchParams(location.search);
  var src=(p.get('src')||'').toLowerCase(); if(['yt','ig','tt','qr'].indexOf(src)<0) src='web';
  var v=(p.get('v')||'').replace(/[^a-z0-9_-]/gi,'').slice(0,24)||'bio';
  var camp=key+'_'+src+'_'+v;
  var ios='https://apps.apple.com/app/id'+app.ios+'?ct='+encodeURIComponent(camp)+(cfg.appleProvider?'&pt='+encodeURIComponent(cfg.appleProvider)+'&mt=8':'');
  var aos='https://play.google.com/store/apps/details?id='+app.play+'&referrer='+encodeURIComponent('utm_source='+src+'&utm_medium='+(v==='bio'?'profile':'video')+'&utm_campaign='+camp);
  document.title=app.name; document.getElementById('name').textContent=app.name;
  document.getElementById('ios').href=ios; document.getElementById('aos').href=aos;
  var ua=navigator.userAgent||'';
  if(/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&'ontouchend' in document)) location.replace(ios);
  else if(/Android/i.test(ua)) location.replace(aos);
})();
