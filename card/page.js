(function () {
  'use strict';
  var d = document, raw = '', no = 0;
  try { raw = new URLSearchParams(location.search).get('il') || ''; } catch (e) { raw = ''; }
  if (/^\d{1,2}$/.test(raw)) { no = parseInt(raw, 10); if (no < 1 || no > 60) no = 0; }
  var bad = d.getElementById('cd-bad'), host = d.getElementById('cd-view');
  function fail() { host.hidden = true; bad.hidden = false; }
  if (!no || !window.UNLN_CARDVIEW) { fail(); return; }
  host.hidden = false;
  window.UNLN_CARDVIEW.create(host).set(no).catch(fail);
})();
