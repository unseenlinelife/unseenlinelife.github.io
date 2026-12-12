// 유료 신청 스위치(홈 · 이용안내 공용). 이 한 줄만 바꾼다.
// 'open'   = 값 숫자, 「신청하기」(유료 리포트 신청서), 오픈 덤 안내를 보인다(기본).
// 'closed' = v8처럼 값 자리는 「오픈 시 안내」, 단추는 「예약 대기 신청」(카카오톡 채널)으로 돌아간다.
var UNLN_SALE = 'open';

(function (d) {
  var s = UNLN_SALE === 'closed' ? 'closed' : 'open';
  d.documentElement.setAttribute('data-sale', s);
  // 맞지 않는 갈래(data-st)는 화면에서 지운다. 지우기 전에는 CSS가 가린다.
  function prune() { [].forEach.call(d.querySelectorAll('[data-st]'), function (e) { if (e.getAttribute('data-st') !== s) e.parentNode.removeChild(e); }); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', prune); else prune();
})(document);
