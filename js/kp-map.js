(function(){
  var kpMapInited = false;
  function pin(emoji) {
    return L.divIcon({html:'<span style="font-size:22px;line-height:1;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5))">'+emoji+'</span>',className:'',iconSize:[26,26],iconAnchor:[13,24],popupAnchor:[0,-24]});
  }
  function initKPMap() {
    if (kpMapInited) return;
    var el = document.getElementById('kp-map');
    if (!el) return;
    if (!window.L) {
      el.textContent = 'The map could not load. Please use the Google Maps link below.';
      return;
    }
    el.textContent = '';
    var map = L.map('kp-map',{scrollWheelZoom:false}).setView([17.4307,78.6015],14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'\u00a9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    var pts = [
      [[17.4307,78.6015],'\uD83D\uDCCD','<b>K P Estates</b><br>Vision AKR Ventures','\uD83D\uDCCD K P Estates','top'],
      [[17.4585975,78.6066056],'\uD83D\uDE89','Charlapalli Railway Station<br>&lt; 2.5 KM','\uD83D\uDE89 Charlapalli Stn.','right'],
      [[17.411524,78.607031],'\uD83D\uDEE3\uFE0F','Warangal Highway (NH163)<br>&lt; 2.5 KM','\uD83D\uDEE3\uFE0F Warangal Hwy','right'],
      [[17.4276625,78.6030238],'\uD83C\uDFEB','Celeste International School','\uD83C\uDFEB Celeste Intl. School','bottom']
    ];
    var lls = [];
    var ls = document.createElement('style');
    ls.textContent = '.kp-map-label{background:rgba(5,13,26,.88)!important;color:#faf0dc!important;border:none!important;border-radius:4px!important;font-size:11px!important;font-weight:700!important;padding:2px 7px!important;white-space:nowrap!important;box-shadow:0 2px 6px rgba(0,0,0,.4)!important;}.kp-map-label.leaflet-tooltip::before{display:none!important;}';
    document.head.appendChild(ls);
    pts.forEach(function(p){L.marker(p[0],{icon:pin(p[1])}).addTo(map).bindPopup(p[2]).bindTooltip(p[3],{permanent:true,direction:p[4],className:'kp-map-label'});lls.push(p[0]);});
    map.fitBounds(lls,{padding:[28,28]});
    kpMapInited = true;
    setTimeout(function(){map.invalidateSize();},150);
  }
  document.querySelectorAll('[data-open-kp-details]').forEach(function(btn) {
    btn.addEventListener('click', function(){setTimeout(initKPMap,120);});
  });
})();
