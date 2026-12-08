/* 12-08 v7f: 카드 보기 주소 페이지 스크립트(인라인 스크립트 없음). ?il= 은 1~60 숫자만 받는다. 받은 글자는 화면에 넣지 않는다 */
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
