/* 언씬라인 공통 내비 주입(만세력·내 명식). 홈과 같은 상단바·탭 바. 스크립트가 body 맨 앞에서 실행되도록 불러온다 */
(function () {
  var P = location.pathname, cal = /\/calendar\//.test(P), my = /\/myeong\//.test(P), cd = /\/card\//.test(P), R = (cal || my || cd) ? '../' : ''; /* 12-08 v7f: 카드 보기 주소(/card/)도 한 단계 아래 폴더 */
  var T = [['홈', R + 'index.html#home', 'i-home', 'home'], ['샘플', R + 'index.html#sample', 'i-doc', 'sample'], ['상품', R + 'index.html#products', 'i-tag', 'products'], ['신청·문의', R + 'index.html#apply', 'i-edit', 'apply']];
  var M = T.concat([['사주 명식', R + 'myeong/index.html?v=saju', 'i-doc', 'saju'], ['자미 명반', R + 'myeong/index.html?v=ziwei', 'i-doc', 'ziwei'], ['만세력', R + 'calendar/index.html', 'i-cal', 'cal']]); /* 12-05: 하단 탭에서 내 별·만세력 뺌(일단). 12-07 v7e-2: PC 상단 메뉴에 「사주 명식」「자미 명반」을 만세력 앞에 추가(하단 탭 T는 4개 그대로) */
  var on = cal ? 'cal' : my ? (/[?&]v=ziwei(&|$)/.test(location.search) ? 'ziwei' : 'saju') : ''; /* 12-07 v7e-2: /myeong/에서 v=ziwei면 자미 명반, 그 밖은 사주 명식 강조 */
  var sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><symbol id="i-home" viewBox="0 0 24 24"><path d="M4 10.2 12 4l8 6.2V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 0 1 4 19z"/></symbol><symbol id="i-cards" viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="12" height="14" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V17"/></symbol><symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3.5h8l4.5 4.5v12.5H6z"/><path d="M14 3.5V8h4.5M9.5 12.5h6M9.5 16h6"/></symbol><symbol id="i-cal" viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></symbol><symbol id="i-edit" viewBox="0 0 24 24"><path d="M4.5 19.5h4l10-10-4-4-10 10z"/></symbol><symbol id="i-tag" viewBox="0 0 24 24"><path d="M3.5 4.5h8l9 9-7 7-9-9z"/><circle cx="8" cy="9" r="1.5"/></symbol></defs></svg>';
  var brand = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="46 42 247.00 61" role="img" aria-label="UNLN"><title>UNLN</title><clipPath id="mk1t"><rect x="-9999" y="-9999" width="99999" height="10068.51"/></clipPath><clipPath id="mk1b"><rect x="-9999" y="75.06" width="99999" height="99999"/></clipPath><path clip-path="url(#mk1t)" fill="#f3f1ec" d="M83.77 44L83.77 79.78C83.77 86.27 79.23 91.03 72.13 91.03C65.09 91.03 60.48 86.27 60.48 79.78L60.48 44L48.77 44L48.77 80.72C48.77 93.14 58.06 101.34 72.13 101.34C86.19 101.34 95.56 93.14 95.56 80.72L95.56 44Z M157.08 44L145.44 44L145.44 79.94L144.89 79.94L120.21 44L109.89 44L109.89 100.56L121.61 100.56L121.61 64.63L122.08 64.63L146.93 100.56L157.08 100.56Z M171.41 100.56L212.51 100.56L212.51 90.88L183.13 90.88L183.13 44L171.41 44Z M272.07 44L260.43 44L260.43 79.94L259.88 79.94L235.20 44L224.88 44L224.88 100.56L236.60 100.56L236.60 64.63L237.07 64.63L261.92 100.56L272.07 100.56Z"/><path clip-path="url(#mk1b)" fill="#f3f1ec" d="M83.77 44L83.77 79.78C83.77 86.27 79.23 91.03 72.13 91.03C65.09 91.03 60.48 86.27 60.48 79.78L60.48 44L48.77 44L48.77 80.72C48.77 93.14 58.06 101.34 72.13 101.34C86.19 101.34 95.56 93.14 95.56 80.72L95.56 44Z M157.08 44L145.44 44L145.44 79.94L144.89 79.94L120.21 44L109.89 44L109.89 100.56L121.61 100.56L121.61 64.63L122.08 64.63L146.93 100.56L157.08 100.56Z M171.41 100.56L212.51 100.56L212.51 90.88L183.13 90.88L183.13 44L171.41 44Z M272.07 44L260.43 44L260.43 79.94L259.88 79.94L235.20 44L224.88 44L224.88 100.56L236.60 100.56L236.60 64.63L237.07 64.63L261.92 100.56L272.07 100.56Z"/><rect x="280.07" y="90.06" width="10.5" height="10.5" fill="#f36458"/></svg>';
  var menu = M.map(function (t) { return '<a href="' + t[1] + '"' + (t[3] === on ? ' class="on" aria-current="page"' : '') + '>' + t[0] + '</a>'; }).join('');
  var top = document.createElement('header');
  top.className = 'unln-top';
  top.innerHTML = '<div class="in"><a class="brand" href="' + R + 'index.html#home" aria-label="UNLN 언씬라인 홈으로">' + brand + '<span>언씬라인</span></a><nav class="menu" aria-label="주요 메뉴">' + menu + '</nav><a class="cta" href="https://forms.gle/2QW6NWZhCTcyH7Yf9" target="_blank" rel="noopener noreferrer">무료 기질카드</a></div>';
  document.body.classList.add('has-nav');
  document.body.insertBefore(top, document.body.firstChild);
  document.body.insertAdjacentHTML('afterbegin', sprite);
  var tb = document.createElement('nav');
  tb.className = 'unln-tabbar'; tb.setAttribute('aria-label', '화면');
  tb.innerHTML = T.map(function (t) { return '<a href="' + t[1] + '"' + (t[3] === on ? ' class="on" aria-current="page"' : '') + '><svg class="ic" aria-hidden="true"><use href="#' + t[2] + '"/></svg>' + t[0] + '</a>'; }).join('');
  /* 12-07 v7e-2: /myeong/에서 보기 전환(새로고침 없이 주소 v만 바뀜) 뒤에도 상단 메뉴 강조를 주소에 맞춤 */
  if (my) {
    var reOn = function () {
      var v = /[?&]v=ziwei(&|$)/.test(location.search) ? 'ziwei' : 'saju';
      [].forEach.call(top.querySelectorAll('.menu a'), function (a, i) { var o = M[i][3] === v; a.classList.toggle('on', o); if (o) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    };
    document.addEventListener('click', function () { setTimeout(reOn, 0); });
    addEventListener('popstate', reOn);
  }
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(tb); });
  if (document.readyState !== 'loading') document.body.appendChild(tb);
})();
