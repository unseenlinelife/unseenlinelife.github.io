(function () {
  var P = location.pathname, cal = /\/calendar\//.test(P), my = /\/myeong\//.test(P), cd = /\/card\//.test(P), R = (cal || my || cd) ? '../' : '';
  var T = [['홈', R + 'index.html#top'], ['이야기', R + 'index.html#story'], ['리포트', R + 'report/index.html'], ['신청', R + 'index.html#apply'], ['체험하기', R + 'index.html#free'], ['문의', R + 'index.html#ask']];
  var on = (cal || my || cd) ? 4 : -1;
  var brand = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="46 42 247.00 61" role="img" aria-label="UNLN"><title>UNLN</title><clipPath id="mk1t"><rect x="-9999" y="-9999" width="99999" height="10068.51"/></clipPath><clipPath id="mk1b"><rect x="-9999" y="75.06" width="99999" height="99999"/></clipPath><path clip-path="url(#mk1t)" fill="#f3f1ec" d="M83.77 44L83.77 79.78C83.77 86.27 79.23 91.03 72.13 91.03C65.09 91.03 60.48 86.27 60.48 79.78L60.48 44L48.77 44L48.77 80.72C48.77 93.14 58.06 101.34 72.13 101.34C86.19 101.34 95.56 93.14 95.56 80.72L95.56 44Z M157.08 44L145.44 44L145.44 79.94L144.89 79.94L120.21 44L109.89 44L109.89 100.56L121.61 100.56L121.61 64.63L122.08 64.63L146.93 100.56L157.08 100.56Z M171.41 100.56L212.51 100.56L212.51 90.88L183.13 90.88L183.13 44L171.41 44Z M272.07 44L260.43 44L260.43 79.94L259.88 79.94L235.20 44L224.88 44L224.88 100.56L236.60 100.56L236.60 64.63L237.07 64.63L261.92 100.56L272.07 100.56Z"/><path clip-path="url(#mk1b)" fill="#f3f1ec" d="M83.77 44L83.77 79.78C83.77 86.27 79.23 91.03 72.13 91.03C65.09 91.03 60.48 86.27 60.48 79.78L60.48 44L48.77 44L48.77 80.72C48.77 93.14 58.06 101.34 72.13 101.34C86.19 101.34 95.56 93.14 95.56 80.72L95.56 44Z M157.08 44L145.44 44L145.44 79.94L144.89 79.94L120.21 44L109.89 44L109.89 100.56L121.61 100.56L121.61 64.63L122.08 64.63L146.93 100.56L157.08 100.56Z M171.41 100.56L212.51 100.56L212.51 90.88L183.13 90.88L183.13 44L171.41 44Z M272.07 44L260.43 44L260.43 79.94L259.88 79.94L235.20 44L224.88 44L224.88 100.56L236.60 100.56L236.60 64.63L237.07 64.63L261.92 100.56L272.07 100.56Z"/><rect x="280.07" y="90.06" width="10.5" height="10.5" fill="#f36458"/></svg>';
  var items = function () { return T.map(function (t, i) { return '<a href="' + t[1] + '"' + (i === on ? ' class="on"' : '') + '>' + t[0] + '</a>'; }).join(''); };
  var top = document.createElement('header');
  top.className = 'unln-top';
  top.innerHTML = '<div class="in"><a class="brand" href="' + R + 'index.html#top" aria-label="UNLN 언씬라인 홈으로">' + brand + '<span>언씬라인</span></a><nav class="menu" aria-label="주 메뉴">' + items() + '</nav><a class="cta" href="' + R + 'index.html#free">처음 만나는 나의 기질</a></div>';
  document.body.classList.add('has-nav');
  document.body.insertBefore(top, document.body.firstChild);
  var tb = document.createElement('nav');
  tb.className = 'unln-tabbar'; tb.setAttribute('aria-label', '빠른 이동');
  tb.innerHTML = items();
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(tb); });
  if (document.readyState !== 'loading') document.body.appendChild(tb);
})();
