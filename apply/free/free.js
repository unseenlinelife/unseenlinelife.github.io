// 무료 「처음 만나는 나의 기질」 신청서: 유료 신청서(apply.js)와 같은 동작. 본문에 kind:'free'를 넣어 받는 쪽이 「웹접수_기질」 탭에 쌓게 한다.
// 검사 → 보내기(apply-config.js의 UNLN_APPLY_ENDPOINT로 POST, 본문 JSON을 text/plain으로) → 접수 번호 표시.
// 태어난 시각을 「몰라요」로 고르면 안내만 보이고 보내지 않는다(시각 모름이면 카드를 만들지 않음).
// 입력값은 주소창·localStorage·콘솔에 남기지 않는다.
(function () {
  var d = document, f = d.getElementById('af'); if (!f) return;
  var E = String(window.UNLN_APPLY_ENDPOINT || '').trim();
  if (!E) { f.hidden = true; d.getElementById('af-fallback').hidden = false; return; }
  var Q = [].slice.call(f.querySelectorAll('.q')), go = d.getElementById('af-go'), st = d.getElementById('af-st'), fail = d.getElementById('af-fail');
  var busy = false, sent = false, sid = (function () { var a = new Uint8Array(12); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; }); return [].map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); })();
  // 태어난 시각: 「몰라요」면 안내 칸만 보이고 나머지 칸과 제출 단추를 숨긴다
  function branch() {
    var c = f.querySelector('input[data-go]:checked'), v = c ? c.getAttribute('data-go') : '';
    [].forEach.call(f.querySelectorAll('[data-show]'), function (el) { el.hidden = el.getAttribute('data-show') !== v; });
    [].forEach.call(f.querySelectorAll('[data-hide]'), function (el) { el.hidden = el.getAttribute('data-hide') === v; });
  }
  [].forEach.call(f.querySelectorAll('input[data-go]'), function (x) { x.addEventListener('change', branch); }); branch();
  function off(q) { return !!q.closest('[hidden]'); }
  function val(q) {
    var t = q.getAttribute('data-t');
    if (t === 'text' || t === 'long') return q.querySelector('input,textarea').value.trim();
    if (t === 'select') return q.querySelector('select').value;
    return [].filter.call(q.querySelectorAll('input'), function (i) { return i.checked; }).map(function (i) { return i.value; }).join(', ');
  }
  function check(q) {
    if (off(q)) return '';
    var t = q.getAttribute('data-t'), v = val(q), req = q.hasAttribute('data-req'), mx = +q.getAttribute('data-max') || 0, mn = +q.getAttribute('data-min') || 0, rx = q.getAttribute('data-rx');
    if (!v) return req ? (t === 'check' ? '체크해 주셔야 제출할 수 있습니다' : '필수 질문입니다.') : '';
    if (mx && v.length > mx) return mx + '자 이내로 적어 주세요';
    if (mn && v.length < mn) return mn + '자 이상 ' + mx + '자 이내로 적어 주세요';
    if (rx && !new RegExp(rx).test(v)) return q.getAttribute('data-rxm');
    return '';
  }
  function show(q, msg) { var e = q.querySelector('.qe'); e.textContent = msg; e.hidden = !msg; q.classList.toggle('bad', !!msg); var i = q.querySelector('input,textarea,select'); if (i && (q.getAttribute('data-t') === 'text' || q.getAttribute('data-t') === 'long' || q.getAttribute('data-t') === 'select')) i.setAttribute('aria-invalid', msg ? 'true' : 'false'); }
  Q.forEach(function (q) { q.addEventListener('change', function () { if (q.classList.contains('bad')) show(q, check(q)); }); q.addEventListener('input', function () { if (q.classList.contains('bad')) show(q, check(q)); }); });
  function setBusy(on, msg) { busy = on; go.disabled = on; st.textContent = msg || ''; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy || sent || off(go)) return;
    fail.hidden = true;
    var first = null;
    Q.forEach(function (q) { var m = check(q); show(q, m); if (m && !first) first = q; });
    if (first) { var i = first.querySelector('input,textarea,select'); first.scrollIntoView({ block: 'center' }); if (i) i.focus({ preventScroll: true }); return; }
    var hp = d.getElementById('af-hp').value;
    var a = {}; Q.forEach(function (q) { a[q.getAttribute('data-k')] = off(q) ? '' : val(q); });
    var body = JSON.stringify({ v: 1, kind: 'free', id: sid, hp: hp, answers: a });
    if (body.length > 20000) { fail.hidden = false; return; }
    setBusy(true, '보내는 중입니다…');
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
    fetch(E, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, credentials: 'omit', cache: 'no-store', redirect: 'follow', referrerPolicy: 'no-referrer', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) {
        clearTimeout(tm);
        if (!j || j.ok !== true || !j.no) throw 0;
        sent = true; setBusy(false);
        d.getElementById('af-no').textContent = String(j.no).slice(0, 20);
        f.reset(); f.hidden = true;
        var dn = d.getElementById('af-done'); dn.hidden = false; dn.scrollIntoView({ block: 'start' }); dn.focus({ preventScroll: true });
      })
      .catch(function () { clearTimeout(tm); setBusy(false); fail.hidden = false; fail.scrollIntoView({ block: 'center' }); });
  });
})();
