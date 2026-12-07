/* 언씬라인 모바일 첫 장면 인트로(로고 모션). 엔진: UNLN_모션_엔진_v9 · 설정: 설정_v8 + 블랙·speed 1.3·hold 0.8 · 글자는 윤곽으로 미리 바꿈 */
// UNLN 로고 모션 엔진 v9 — 편집기(브라우저)와 렌더러(Node)가 같이 쓴다
// createScene(설정, 자료) → { T(타임라인), dur, frame(t, {W,H,view,compare}) → SVG 문자열, still() }
// v6: 마무리 문구·기둥 글자를 직접 입력(실제 Pretendard 글꼴로 그림, 크기·굵기·자간·정렬 조절). 글자 폭은 env.measure로 잼
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.UNLN_ENGINE = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DEFAULTS = {
    weight: 'Bold', cut: 5.09, letterScale: 1, lExtend: 0, cellWidth: 67.005, dotSize: 10.5,
    readTrace: true,       // 칸 그어가기(년주→시주, 천간→지지)
    readLabels: true,      // 기둥 위 글자
    readBox: false,        // 붉은 읽기 상자
    labelKeep: false,      // 기둥 글자를 마지막 화면까지 남김
    // 기둥 글자(직접 입력): [년주(오른쪽), 월주, 일주, 시주(왼쪽)]
    labels: ['YEAR', 'MONTH', 'DAY', 'HOUR'], labelSize: 7, labelWeight: 600, labelTrack: 0.14, labelGap: 7,
    ending: 'full',        // full(한영+슬로건) | name(한영) | none
    // 마무리 문구(직접 입력). 크기·자간·간격은 로고 단위(대문자 높이 56.56 기준), 자간은 글자 크기 대비 비율
    textKo: '언씬라인', textEn: 'UNSEENLINE',
    nameSize: 21, nameSizeEn: 21, nameWeightKo: 700, nameWeightEn: 700, nameTrackKo: -0.01, nameTrackEn: 0.04,
    nameAlign: 'justify',  // justify(한글 왼쪽·영문 오른쪽 끝) | left | center | right
    nameGap: 0.35,         // 한글과 영문 사이(글자 크기 대비), justify가 아닐 때
    textSlogan: '보이지 않는 운명의 선을 읽습니다.',
    sloganSize: 21, sloganFit: true, sloganWeight: 400, sloganTrack: -0.01,
    sloganAlign: 'left',   // left | center | right (sloganFit이면 로고 폭에 꼭 맞춤)
    // v7: 영문 슬로건(한글 슬로건 아래). 비우면 안 보임
    textSloganEn: 'Reading the unseen lines of fate', sloganEnSize: 11.5, sloganEnFit: false, sloganEnWeight: 400, sloganEnTrack: 0.01, sloganEnAlign: 'left', gapSloganEn: 6,
    gapGrid: 15, gapLines: 9,
    theme: 'light', speed: 1, hold: 1.4, blur: true, sound: true, volume: 1,
  };
  const LABEL_SETS = { 'YEAR MONTH DAY HOUR': ['YEAR', 'MONTH', 'DAY', 'HOUR'], 'Y M D H': ['Y', 'M', 'D', 'H'], '년 월 일 시': ['년', '월', '일', '시'] };
  // 기둥 글자 프리셋(풀워드는 작게)
  const LABEL_PRESETS = {
    'Y M D H': { labels: ['Y', 'M', 'D', 'H'], labelSize: 8, labelWeight: 600, labelTrack: 0 },
    'YEAR MONTH DAY HOUR': { labels: ['YEAR', 'MONTH', 'DAY', 'HOUR'], labelSize: 5.5, labelWeight: 600, labelTrack: 0.16 },
    '년 월 일 시': { labels: ['년', '월', '일', '시'], labelSize: 7.5, labelWeight: 500, labelTrack: 0 },
  };
  // 마무리 문구 프리셋. '원래 문구'는 확정 잠금형(UNLN_기본_사주슬로건.svg)에서 역산한 값(언씬라인 SemiBold 19.2, 영문 Medium 15. 12-07 v7e: 영문 표기 UNSEENLINE(타3·타5, 요15), 같은 기준선, 간격 7)
  const TEXT_PRESETS = {
    '원래 문구': { textKo: '언씬라인', textEn: 'UNSEENLINE', nameSize: 19.2, nameSizeEn: 15, nameWeightKo: 600, nameWeightEn: 500, nameTrackKo: 0, nameTrackEn: 0, nameAlign: 'left', nameGap: 0.365, textSlogan: '보이지 않는 운명의 선을 읽습니다.', sloganFit: true, sloganWeight: 400, sloganTrack: 0, sloganAlign: 'left', gapGrid: 14.87, gapLines: 9.3, textSloganEn: 'Reading the unseen lines of fate', sloganEnSize: 11.5, sloganEnFit: false, sloganEnWeight: 400, sloganEnTrack: 0.01, sloganEnAlign: 'left', gapSloganEn: 6 },
    'UNSEENLINE 양끝': { textKo: '언씬라인', textEn: 'UNSEENLINE', nameSize: 21, nameSizeEn: 21, nameWeightKo: 700, nameWeightEn: 700, nameTrackKo: -0.01, nameTrackEn: 0.04, nameAlign: 'justify', nameGap: 0.35, textSlogan: '보이지 않는 운명의 선을 읽습니다.', sloganFit: true, sloganWeight: 400, sloganTrack: -0.01, sloganAlign: 'left', gapGrid: 15, gapLines: 9, textSloganEn: 'Reading the unseen lines of fate', sloganEnSize: 11.5, sloganEnFit: false, sloganEnWeight: 400, sloganEnTrack: 0.01, sloganEnAlign: 'left', gapSloganEn: 6 },
  };
  const PRESETS = {
    '확정 로고': {},
    '설정_v1 (내 모양)': { weight: 'Bold', cut: 5.77, letterScale: 1, lExtend: 4, cellWidth: 64, dotSize: 10.5 },
    '설정_v5 (내 모양)': { weight: 'Bold', cut: 5.55, letterScale: 1, lExtend: 5, cellWidth: 64, dotSize: 10.5 },
    'Claude 추천': { weight: 'ExtraBold', cut: 5.77, lExtend: 4, cellWidth: 64 },
    '원본 GIF 느낌': { weight: 'Black', cut: 6.4, lExtend: 3, cellWidth: 60 },
  };
  const THEMES = {
    light: { bg: '#fbfaf7', grid: '#e2e0d8', line: '#9b988e', ink: '#211922', red: '#d01f2c' },
    black: { bg: '#262622', grid: '#3d3b36', line: '#8a877d', ink: '#f3f1ec', red: '#f36458' },
  };
  // v4 설정(reading 하나만 고르던 방식)을 v5 체크 방식으로 바꿔 읽음
  function normalize(o) {
    const s = Object.assign({}, DEFAULTS, o || {});
    if (o && typeof o.reading === 'string' && o.readTrace === undefined) {
      s.readTrace = o.reading === 'trace'; s.readBox = o.reading === 'redbox'; s.readLabels = o.reading === 'labels';
      if (o.reading === 'labels') s.labels = LABEL_SETS['년 월 일 시'].slice();
    }
    if (o && o.labelLang && !o.labels) s.labels = (o.labelLang === 'ko' ? LABEL_SETS['년 월 일 시'] : LABEL_SETS['YEAR MONTH DAY HOUR']).slice();
    if (o && o.textAlign && !o.nameAlign) s.nameAlign = o.textAlign === 'left' ? 'left' : 'justify';
    if (!Array.isArray(s.labels) || s.labels.length !== 4) s.labels = DEFAULTS.labels.slice();
    for (const k of ['reading', '_설명', 'labelLang', 'textCase', 'textAlign']) delete s[k];
    return s;
  }
  // 글자 폭 재기가 없을 때(예비용) 대략값
  const roughMeasure = (text, size, weight, track) => { const n = [...text].length, w = [...text].reduce((a, c) => a + (/[가-힣]/.test(c) ? 0.92 : /[A-Z]/.test(c) ? 0.7 : 0.55), 0) * size + track * Math.max(0, n - 1); return { x1: 0, x2: w, y1: -0.75 * size, y2: 0.05 * size, adv: w + track }; };
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (t, r) => clamp((t - r[0]) / (r[1] - r[0]));
  const lerp = (a, b, p) => a + (b - a) * p;
  const E = {
    sineIn: p => 1 - Math.cos(p * Math.PI / 2), sineOut: p => Math.sin(p * Math.PI / 2), sineInOut: p => -(Math.cos(Math.PI * p) - 1) / 2,
    quintIn: p => p ** 5, quintInOut: p => p < .5 ? 16 * p ** 5 : 1 - (-2 * p + 2) ** 5 / 2,
    expoOut: p => p >= 1 ? 1 : 1 - 2 ** (-10 * p),
    expoInOut: p => p <= 0 ? 0 : p >= 1 ? 1 : p < .5 ? 2 ** (20 * p - 10) / 2 : (2 - 2 ** (-20 * p + 10)) / 2,
  };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, p) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, '0')).join(''); };
  const f3 = v => (Math.round(v * 1000) / 1000).toString();

  // 읽는 순서: 년주(오른쪽 칸)부터 시주(왼쪽)까지, 기둥마다 천간(위)→지지(아래)
  const ORDER = []; for (let c = 3; c >= 0; c--) { ORDER.push([c, 0]); ORDER.push([c, 1]); }

  function timeline(s) {
    const k = 1 / s.speed, T = {};
    T.fadeIn = [0, 0.35 * k];
    T.absorb = { start: 0.55 * k, stagger: 0.07 * k, dur: 0.5 * k };
    T.close = [1.10 * k, 1.75 * k];
    T.zoom = [1.10 * k, 3.05 * k];
    T.fall = [1.75 * k, 2.35 * k];
    T.eSquare = [2.20 * k, 2.30 * k];
    T.spread = { start: 2.35 * k, stagger: 0.04 * k, dur: 0.65 * k };
    T.extend = [2.35 * k, 3.05 * k];
    T.vanish = [3.05 * k, 3.40 * k];
    const r0 = 3.35 * k;
    let readEnd;
    if (s.readTrace) {
      T.trace = { start: r0, step: 0.15 * k, dur: 0.22 * k };
      T.steps = ORDER.map((cr, i) => r0 + i * 0.15 * k);
      readEnd = T.steps[7] + 0.22 * k;
    } else {
      T.grid = { start: r0, stagger: 0.06 * k, dur: 0.42 * k }; T.edges = [r0 + 0.15 * k, r0 + 0.6 * k];
      const g = r0 + 0.62 * k;
      T.steps = ORDER.map((cr, i) => g + i * 0.13 * k);
      readEnd = (s.readBox || s.readLabels) ? T.steps[7] + 0.2 * k : g;
    }
    T.stepDur = s.readTrace ? 0.22 * k : 0.13 * k;
    T.draw = [readEnd + 0.05 * k, readEnd + 0.55 * k];
    T.labelOut = [T.draw[0], T.draw[0] + 0.35 * k];
    T.stamp = [T.draw[1], T.draw[1] + 0.4 * k];
    T.text1 = [T.stamp[1] - 0.05 * k, T.stamp[1] + 0.55 * k];
    T.text2 = [T.text1[0] + 0.15 * k, T.text1[1] + 0.15 * k];
    T.text3 = [T.text2[0] + 0.15 * k, T.text2[1] + 0.15 * k];
    T.pan = [T.text1[0], T.text1[0] + 0.7 * k];
    const end = s.ending === 'none' ? T.stamp[1] : s.ending === 'name' ? T.text1[1] : (s.textSloganEn ? T.text3[1] : T.text2[1]);
    T.fadeOut = [end + s.hold, end + s.hold + 0.45 * k];
    T.dur = T.fadeOut[1] + 0.1;
    return T;
  }

  function partial(pts, frac) {
    if (frac <= 0) return null;
    const segs = []; let total = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); total += l; }
    let left = total * Math.min(frac, 1); const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      if (left >= segs[i - 1]) { out.push(pts[i]); left -= segs[i - 1]; continue; }
      const q = left / segs[i - 1]; out.push([lerp(pts[i - 1][0], pts[i][0], q), lerp(pts[i - 1][1], pts[i][1], q)]); break;
    }
    return out.map(p => f3(p[0]) + ',' + f3(p[1])).join(' ');
  }

  // env.measure(text, size, weight, trackUnits) → { x1, x2, y1, y2, adv } (펜 시작점·기준선 기준, 위쪽이 음수)
  function createScene(settings, A, env = {}) {
    const s = normalize(settings);
    const measure = env.measure || roughMeasure;
    const C = THEMES[s.theme] || THEMES.light;
    const G = A.weights[s.weight] || A.weights.Bold;
    const T = timeline(s);
    const ls = s.letterScale, CAP = A.cap * ls;
    const WAIST = 100.565, BASE = WAIST + CAP / 2, GTOP = 44, GBOT = 157.13, CX = 375.52 / 2, CY = 201.13 / 2;

    const gl = {};
    for (const ch of 'UNSEI') { const g = G[ch]; gl[ch] = { d: g.d, x1: g.x1 * ls, w: g.w * ls, adv: g.adv * ls, bcx: (g.x1 + g.w / 2) * ls }; }
    { const L = G.L, x2 = L.x2 + s.lExtend, cap = A.cap;
      gl.L = { d: `M${L.x1} 0L${f3(x2)} 0L${f3(x2)} ${-L.foot}L${L.x3} ${-L.foot}L${L.x3} ${-cap}L${L.x1} ${-cap}Z`, x1: L.x1 * ls, w: (x2 - L.x1) * ls, adv: (L.adv + s.lExtend) * ls, bcx: (L.x1 + x2) / 2 * ls }; }
    const I_W = gl.I.w;

    const cw = s.cellWidth, gridW = cw * 4, dotS = s.dotSize, compW = gridW + 9 + dotS;
    const gL = CX - compW / 2, gR = gL + gridW;
    const CELLS = [0, 1, 2, 3, 4].map(i => gL + cw * i);
    const CENT = [0, 1, 2, 3].map(i => gL + cw * (i + 0.5));
    const DOT = { x: gR + 9, y: BASE - dotS, s: dotS };
    const logoL = gL, logoR = DOT.x + DOT.s, logoW = logoR - logoL;

    // ---- 마무리 문구(직접 입력): 실제 글꼴로 그리고, 잰 폭으로 로고 가장자리(잉크 기준)에 맞춘다 ----
    const logoMid = (logoL + logoR) / 2;
    const T_KO = String(s.textKo || ''), T_EN = String(s.textEn || ''), T_SL = String(s.textSlogan || '');
    const nSE = s.nameSizeEn || s.nameSize, nTK = s.nameTrackKo * s.nameSize, nTE = s.nameTrackEn * nSE;
    const mKo = T_KO ? measure(T_KO, s.nameSize, s.nameWeightKo, nTK) : null;
    const mEn = T_EN ? measure(T_EN, nSE, s.nameWeightEn, nTE) : null;
    let sloSize = s.sloganSize, sTr = s.sloganTrack * sloSize;
    if (T_SL && s.sloganFit) { const m1 = measure(T_SL, 100, s.sloganWeight, s.sloganTrack * 100); sloSize = 100 * logoW / Math.max(1, m1.x2 - m1.x1); sTr = s.sloganTrack * sloSize; }
    const mSl = T_SL ? measure(T_SL, sloSize, s.sloganWeight, sTr) : null;
    // 이름 줄 가로 배치(잉크 기준)
    let koX = 0, enX = 0;
    if (mKo || mEn) {
      const wKo = mKo ? mKo.x2 - mKo.x1 : 0, wEn = mEn ? mEn.x2 - mEn.x1 : 0, gap = mKo && mEn ? s.nameGap * s.nameSize : 0, total = wKo + gap + wEn;
      if (s.nameAlign === 'justify' && mKo && mEn) { koX = logoL - mKo.x1; enX = logoR - mEn.x2; }
      else {
        const left = s.nameAlign === 'center' ? logoMid - total / 2 : s.nameAlign === 'right' ? logoR - total : logoL;
        if (mKo) koX = left - mKo.x1; if (mEn) enX = left + wKo + gap - mEn.x1;
      }
    }
    const nTop = Math.min(mKo ? mKo.y1 : 0, mEn ? mEn.y1 : 0), nBot = Math.max(mKo ? mKo.y2 : 0, mEn ? mEn.y2 : 0);
    const hasName = !!(mKo || mEn);
    const nameBase = GBOT + s.gapGrid - nTop;
    const nameBottom = hasName ? nameBase + nBot : GBOT;
    const sloBase = (hasName ? nameBottom + s.gapLines : GBOT + s.gapGrid) - (mSl ? mSl.y1 : 0);
    const sloBottom = mSl ? sloBase + mSl.y2 : nameBottom;
    const sloX = !mSl ? 0 : s.sloganFit || s.sloganAlign === 'left' ? logoL - mSl.x1 : s.sloganAlign === 'right' ? logoR - mSl.x2 : logoMid - (mSl.x1 + mSl.x2) / 2;
    const T_SE = String(s.textSloganEn || '');
    let seSize = s.sloganEnSize, seTr = s.sloganEnTrack * seSize;
    if (T_SE && s.sloganEnFit) { const m1 = measure(T_SE, 100, s.sloganEnWeight, s.sloganEnTrack * 100); seSize = 100 * logoW / Math.max(1, m1.x2 - m1.x1); seTr = s.sloganEnTrack * seSize; }
    const mSE = T_SE ? measure(T_SE, seSize, s.sloganEnWeight, seTr) : null;
    const seBase = sloBottom + s.gapSloganEn - (mSE ? mSE.y1 : 0), seBottom = mSE ? seBase + mSE.y2 : sloBottom;
    const seX = !mSE ? 0 : s.sloganEnFit || s.sloganEnAlign === 'left' ? logoL - mSE.x1 : s.sloganEnAlign === 'right' ? logoR - mSE.x2 : logoMid - (mSE.x1 + mSE.x2) / 2;
    const VB_H = s.ending === 'full' ? Math.max(sloBottom, nameBottom, seBottom) + 44 : s.ending === 'name' ? nameBottom + 44 : 201.13, CY_END = VB_H / 2;
    // v9: env.textPath가 있으면 글자를 윤곽(path)으로 그린다(홈페이지처럼 글꼴이 없을 수 있는 곳)
    const txt = (str, x, y, size, weight, track, extra = '') => env.textPath ? `<path transform="translate(${f3(x)} ${f3(y)})" d="${env.textPath(String(str), size, weight, track)}"${extra}/>` : `<text x="${f3(x)}" y="${f3(y)}" font-family="Pretendard" font-size="${f3(size)}" font-weight="${weight}" text-rendering="geometricPrecision"${track ? ` letter-spacing="${f3(track)}"` : ''} xml:space="preserve"${extra}>${esc(str)}</text>`;
    // 기둥 글자 자리(잉크 가운데를 칸 가운데에)
    const lTr = s.labelTrack * s.labelSize;
    const labelM = s.labels.map(str => str ? measure(String(str), s.labelSize, s.labelWeight, lTr) : null);

    function layout(str, track = 1.2 * ls) {
      let pen = 0; const xs = [];
      for (const ch of str) { xs.push(pen + gl[ch].bcx); pen += gl[ch].adv + track; }
      const first = xs[0] - gl[str[0]].w / 2, last = xs[xs.length - 1] + gl[str[str.length - 1]].w / 2;
      const off = CX - (first + last) / 2;
      return { xs: xs.map(x => x + off), width: last - first };
    }
    const START = layout('UNSEENLINE'), MID = layout('UNLINE');
    const sx = { U: START.xs[0], N1: START.xs[1], L: START.xs[6], I: START.xs[7], N2: START.xs[8], E: START.xs[9] };
    const mx = { U: MID.xs[0], N1: MID.xs[1], L: MID.xs[2], I: MID.xs[3], N2: MID.xs[4], E: MID.xs[5] };
    const fx = { U: CENT[0], N1: CENT[1], L: CENT[2], N2: CENT[3] };

    // 칸 그어가기 경로(이미 그은 변은 건너뜀)
    const traces = ORDER.map(([c, r]) => {
      const y = r ? GBOT : GTOP;
      return c === 3 ? [[CELLS[4], WAIST], [CELLS[4], y], [CELLS[3], y], [CELLS[3], WAIST]] : [[CELLS[c + 1], y], [CELLS[c], y], [CELLS[c], WAIST]];
    });
    const labelCol = mix(C.ink, C.bg, 0.3);

    function frame(t, o = {}) {
      const W = o.W || 1080, H = o.H || 1080;
      const S0 = Math.min(0.84 * W / START.width, 0.5 * H / CAP);
      const S1 = Math.min(0.72 * W / compW, 0.78 * H / (GBOT - GTOP), 0.86 * H / (VB_H - 88), 0.86 * W / logoW);
      const cam = o.view || (() => {
        const pushEnd = s.ending === 'none' ? T.stamp[1] : T.text1[0];   // v8: 정지 구간에서는 카메라를 멈춰 글자 떨림을 없앰
        const sc = lerp(S0, S1, E.expoInOut(seg(t, T.zoom))) * (1 + 0.03 * E.sineInOut(seg(t, [T.zoom[1], pushEnd])));
        const cy = lerp(CY, CY_END, E.expoInOut(seg(t, T.pan)));
        return { s: sc, tx: W / 2 - CX * sc, ty: H / 2 - cy * sc };
      })();
      const fade = o.view ? 1 : Math.min(E.sineOut(seg(t, T.fadeIn)), 1 - E.sineIn(seg(t, T.fadeOut)));
      const P = [], D = [];
      const pClose = E.expoInOut(seg(t, T.close));
      const cellP = i => E.expoOut(seg(t, [T.spread.start + i * T.spread.stagger, T.spread.start + T.spread.dur + i * T.spread.stagger]));
      const posX = (key, i) => { const x = lerp(sx[key], mx[key], pClose); return fx[key] !== undefined ? lerp(x, fx[key], cellP(i)) : x; };
      const line = (x1, y1, x2, y2, col, w = 1) => `<line x1="${f3(x1)}" y1="${f3(y1)}" x2="${f3(x2)}" y2="${f3(y2)}" stroke="${col}" stroke-width="${w}"/>`;

      // 1) 격자
      if (T.trace) {
        traces.forEach((pts, i) => {
          const pp = partial(pts, E.sineInOut(seg(t, [T.steps[i], T.steps[i] + T.trace.dur])));
          if (pp) P.push(`<polyline points="${pp}" fill="none" stroke="${C.grid}" stroke-width="1" stroke-linecap="square" stroke-linejoin="miter"/>`);
        });
      } else {
        CELLS.forEach((x, i) => {
          const a = T.grid.start + i * T.grid.stagger, p = E.expoOut(seg(t, [a, a + T.grid.dur])); if (p <= 0) return;
          const h = (GBOT - WAIST) * p; P.push(line(x, WAIST - h, x, WAIST + h, C.grid));
        });
        const ep = E.expoInOut(seg(t, T.edges));
        if (ep > 0) { const m = (gL + gR) / 2, hw = gridW / 2 * ep; for (const y of [GTOP, GBOT]) P.push(line(m - hw, y, m + hw, y, C.grid)); }
      }

      // 2) 글자
      const letter = (ch, x) => { const g = gl[ch]; return `<path transform="translate(${f3(x - g.bcx)} ${f3(BASE)}) scale(${ls})" fill="${C.ink}" d="${g.d}"/>`; };
      const L = [];
      [2, 3, 4, 5].forEach((gi, j) => {
        const a = T.absorb.start + j * T.absorb.stagger, p = E.quintIn(seg(t, [a, a + T.absorb.dur]));
        if (p >= 1) return;
        const half = (CAP / 2 + 3) * (1 - p);
        if (p > 0) { D.push(`<clipPath id="ab${j}"><rect x="-9999" y="${f3(WAIST - half)}" width="99999" height="${f3(half * 2)}"/></clipPath>`); L.push(`<g clip-path="url(#ab${j})">${letter('UNSEENLINE'[gi], START.xs[gi])}</g>`); }
        else L.push(letter('UNSEENLINE'[gi], START.xs[gi]));
      });
      L.push(letter('U', posX('U', 0)), letter('N', posX('N1', 1)), letter('L', posX('L', 2)), letter('N', posX('N2', 3)));
      if (t >= T.vanish[0]) {
        D.push(`<clipPath id="cut"><rect x="-9999" y="-9999" width="99999" height="${f3(9999 + WAIST - s.cut / 2)}"/><rect x="-9999" y="${f3(WAIST + s.cut / 2)}" width="99999" height="99999"/></clipPath>`);
        P.push(`<g clip-path="url(#cut)">${L.join('')}</g>`);
      } else P.push(L.join(''));

      // 3) I → 막대 → 사라짐
      const ix = lerp(sx.I, mx.I, pClose);
      if (t < T.extend[0]) {
        const rot = 90 * E.quintInOut(seg(t, T.fall));
        P.push(`<rect x="${f3(ix - I_W / 2)}" y="${f3(WAIST - CAP / 2)}" width="${f3(I_W)}" height="${f3(CAP)}" fill="${C.ink}" transform="rotate(${f3(rot)} ${f3(ix)} ${WAIST})"/>`);
      } else if (t < T.vanish[1]) {
        const pE = E.expoInOut(seg(t, T.extend)), pV = E.quintInOut(seg(t, T.vanish));
        const x0 = lerp(ix - CAP / 2, gL, pE), x1 = lerp(ix + CAP / 2, gR, pE);
        const th = lerp(lerp(I_W, s.cut, pE), 0, pV);
        if (th > 0.01) P.push(`<rect x="${f3(x0)}" y="${f3(WAIST - th / 2)}" width="${f3(x1 - x0)}" height="${f3(th)}" fill="${C.ink}"/>`);
      }

      // 4) 읽기 효과(겹쳐 쓰기 가능)
      if (s.readLabels) {   // 기둥 글자: 각 기둥의 천간 칸을 읽기 시작할 때 떠오름
        const out = s.labelKeep ? 1 : 1 - E.sineIn(seg(t, T.labelOut));
        for (let j = 0; j < 4; j++) {               // j: 0 년주(오른쪽 칸) … 3 시주(왼쪽 칸)
          const c = 3 - j, m = labelM[j]; if (!m) continue;
          const a = T.steps[j * 2], p = E.expoOut(seg(t, [a, a + 0.45 / s.speed])) * out;
          if (p <= 0) continue;
          P.push(txt(s.labels[j], CENT[c] - (m.x1 + m.x2) / 2, GTOP - s.labelGap - m.y2 + (1 - p) * 3, s.labelSize, s.labelWeight, lTr, ` fill="${labelCol}" opacity="${f3(p)}"`));
        }
      }
      if (s.readBox) {      // 붉은 상자: 읽는 칸을 따라감
        const st = T.steps, n = st.length;
        if (t >= st[0]) {
          let i = n - 1; for (let j = 0; j < n - 1; j++) if (t < st[j + 1]) { i = j; break; }
          const q = i < n - 1 ? E.quintInOut(clamp((t - st[i]) / ((st[i + 1] - st[i]) * 0.65))) : 0;
          const op = Math.min(E.sineOut(clamp((t - st[0]) / 0.12)), 1 - E.sineIn(clamp((t - st[n - 1] - T.stepDur) / 0.2)));
          if (op > 0) {
            const at = ([c, r]) => [CELLS[c], r ? WAIST : GTOP], a0 = at(ORDER[i]), a1 = at(ORDER[Math.min(i + 1, n - 1)]);
            const x = lerp(a0[0], a1[0], q), y = lerp(a0[1], a1[1], q), ins = 2.5, hh = (GBOT - GTOP) / 2;
            P.push(`<rect x="${f3(x + ins)}" y="${f3(y + ins)}" width="${f3(cw - ins * 2)}" height="${f3(hh - ins * 2)}" fill="none" stroke="${C.red}" stroke-width="1.1" opacity="${f3(op)}"/>`);
          }
        }
      }

      // 5) 가운데 선 긋기
      const pl = E.quintInOut(seg(t, T.draw));
      if (pl > 0) P.push(line(gL, WAIST, lerp(gL, gR, pl), WAIST, C.line));

      // 6) E → 낙관 → 눌려 찍힘
      const pS = E.quintInOut(seg(t, T.fall));
      const gE = gl.E, eL = lerp(lerp(sx.E, mx.E, pClose) - gE.w / 2, DOT.x, cellP(4));
      const sq = seg(t, T.eSquare), eCol = mix(C.ink, C.red, E.sineOut(seg(t, [T.fall[0], T.fall[0] + (T.fall[1] - T.fall[0]) * 0.6])));
      if (sq < 1) { const sc = lerp(1, DOT.s / CAP, pS) * ls; P.push(`<path fill="${eCol}" opacity="${f3(1 - sq)}" transform="translate(${f3(eL)} ${f3(BASE)}) scale(${f3(sc)}) translate(${f3(-gE.x1 / ls)} 0)" d="${gE.d}"/>`); }
      if (sq > 0) {
        const st = seg(t, T.stamp);
        const kk = st <= 0 || st >= 1 ? 1 : st < 0.25 ? 1 + 0.2 * E.sineOut(st / 0.25) : 1 + 0.2 * (1 - E.expoOut((st - 0.25) / 0.75));
        const cx = eL + DOT.s / 2, cy = DOT.y + DOT.s / 2, hs = DOT.s * kk / 2;
        P.push(`<rect x="${f3(cx - hs)}" y="${f3(cy - hs)}" width="${f3(hs * 2)}" height="${f3(hs * 2)}" fill="${C.red}" opacity="${f3(sq)}"/>`);
      }

      // 7) 마무리 문구
      if (s.ending !== 'none') {
        const a1 = E.expoOut(seg(t, T.text1)), dy1 = (1 - a1) * 5;
        if (a1 > 0 && hasName) P.push(`<g opacity="${f3(a1)}" fill="${C.ink}">${mKo ? txt(T_KO, koX, nameBase + dy1, s.nameSize, s.nameWeightKo, nTK) : ''}${mEn ? txt(T_EN, enX, nameBase + dy1, nSE, s.nameWeightEn, nTE) : ''}</g>`);
        if (s.ending === 'full' && mSl) { const a2 = E.expoOut(seg(t, T.text2)); if (a2 > 0) P.push(`<g opacity="${f3(a2)}" fill="${C.ink}">${txt(T_SL, sloX, sloBase + (1 - a2) * 5, sloSize, s.sloganWeight, sTr)}</g>`); }
        if (s.ending === 'full' && mSE) { const a3 = E.expoOut(seg(t, T.text3)); if (a3 > 0) P.push(`<g opacity="${f3(a3)}" fill="${C.ink}">${txt(T_SE, seX, seBase + (1 - a3) * 5, seSize, s.sloganEnWeight, seTr)}</g>`); }
      }

      if (o.compare) { const cd = A.confirmed.dot; P.push(`<path d="${A.confirmed.letters}" fill="none" stroke="#0066cc" stroke-width="0.6" opacity="0.9"/><rect x="${cd.x}" y="${cd.y}" width="${cd.s}" height="${cd.s}" fill="none" stroke="#0066cc" stroke-width="0.6"/>`); }

      const vw = o.view ? o.view.w : W, vh = o.view ? o.view.h : H;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="0 0 ${vw} ${vh}"><defs>${D.join('')}</defs><rect width="${vw}" height="${vh}" fill="${C.bg}"/><g transform="translate(${f3(cam.tx)} ${f3(cam.ty)}) scale(${cam.s.toFixed(5)})" opacity="${f3(fade)}">${P.join('')}</g></svg>`;
    }
    function still(widthPx = 1000) { const sc = widthPx / 375.52, h = Math.round(VB_H * sc); return { svg: frame(T.fadeOut[0] - 0.01, { view: { s: sc, tx: 0, ty: 0, w: widthPx, h } }), w: widthPx, h }; }
    return { settings: s, theme: C, T, dur: T.dur, frame, still, geom: { CELLS, DOT, gL, gR, WAIST, logoL, logoR, VB_H } };
  }

  return { DEFAULTS, PRESETS, THEMES, LABEL_SETS, LABEL_PRESETS, TEXT_PRESETS, ease: E, timeline, createScene, normalize };
});


(function () {
  var host = document.getElementById('unln-intro'); if (!host) return;
  var E = window.UNLN_ENGINE, S = {"weight":"Bold","cut":5.55,"letterScale":1,"lExtend":5,"cellWidth":64,"dotSize":10.5,"readTrace":true,"readLabels":true,"readBox":true,"labelKeep":false,"labels":["YEAR","MONTH","DAY","HOUR"],"labelSize":5.5,"labelWeight":600,"labelTrack":0.16,"labelGap":7,"ending":"full","textKo":"언씬라인","textEn":"UNSEENLINE","nameSize":19.2,"nameSizeEn":15,"nameWeightKo":600,"nameWeightEn":500,"nameTrackKo":0,"nameTrackEn":0,"nameAlign":"left","nameGap":0.365,"textSlogan":"보이지 않는 운명의 선을 읽습니다.","sloganSize":21,"sloganFit":true,"sloganWeight":400,"sloganTrack":0,"sloganAlign":"left","textSloganEn":"","sloganEnSize":11.5,"sloganEnFit":false,"sloganEnWeight":400,"sloganEnTrack":0.01,"sloganEnAlign":"left","gapSloganEn":6,"gapGrid":14.87,"gapLines":9.3,"theme":"black","speed":1.3,"hold":0.8,"blur":true,"sound":false,"volume":0.35}, A = {"fontSize":80,"cap":56.563,"weights":{"Bold":{"U":{"d":"M39.766-56.562L39.766-20.781C39.766-14.297 35.234-9.531 28.125-9.531C21.094-9.531 16.484-14.297 16.484-20.781L16.484-56.562L4.766-56.562L4.766-19.844C4.766-7.422 14.063 0.781 28.125 0.781C42.188 0.781 51.563-7.422 51.563-19.844L51.563-56.562","x1":4.766,"w":46.797,"adv":56.328},"N":{"d":"M51.953-56.562L40.313-56.562L40.313-20.625L39.766-20.625L15.078-56.562L4.766-56.562L4.766 0L16.484 0L16.484-35.937L16.953-35.937L41.797 0L51.953 0","x1":4.766,"w":47.188,"adv":56.719},"S":{"d":"M35.469-40.391L46.719-40.391C46.563-50.391 38.281-57.344 25.781-57.344C13.438-57.344 4.375-50.547 4.375-40.234C4.375-31.953 10.234-27.187 19.766-24.844L25.938-23.359C32.109-21.797 35.625-20 35.625-16.172C35.625-11.953 31.641-9.062 25.469-9.062C19.219-9.062 14.688-11.953 14.297-17.656L2.891-17.656C3.203-5.547 11.953 0.781 25.625 0.781C39.375 0.781 47.500-5.781 47.500-16.172C47.500-25.625 40.234-30.547 30.547-32.734L25.469-33.984C20.625-35.078 16.328-36.953 16.406-41.016C16.484-44.766 19.766-47.500 25.703-47.500C31.406-47.500 35-44.844 35.469-40.391","x1":2.891,"w":44.609,"adv":50.391},"E":{"d":"M4.766 0L42.813 0L42.813-9.687L16.484-9.687L16.484-23.437L40.781-23.437L40.781-33.125L16.484-33.125L16.484-46.875L42.734-46.875L42.734-56.562L4.766-56.562","x1":4.766,"w":38.047,"adv":47.109},"I":{"d":"M16.484-56.562L4.766-56.562L4.766 0L16.484 0","x1":4.766,"w":11.719,"adv":21.25},"L":{"x1":4.766,"x2":40.859,"x3":16.484,"foot":9.688,"adv":43.672}}},"labels":{},"confirmed":{"letters":"","dot":{"x":321.02,"y":118.34,"s":10.5}}}, TB = {"언씬라인|19.200|600|0.000":{"m":{"x1":0.787,"x2":64.931,"y1":-15.281,"y2":1.688,"adv":66.375},"d":"M14.76-15.26L12.67-15.26L12.67-10.72L9.66-10.72C9.27-12.81 7.48-14.21 5.27-14.21C2.72-14.21 0.79-12.45 0.79-9.96C0.79-7.46 2.72-5.68 5.27-5.68C7.42-5.68 9.18-7.03 9.62-9.02L12.67-9.02L12.67-2.85L14.76-2.85M15.19-0.36L5.72-0.36L5.72-4.11L3.64-4.11L3.64 1.33L15.19 1.33M5.27-12.39C6.66-12.39 7.71-11.46 7.72-9.96C7.71-8.46 6.66-7.48 5.27-7.48C3.84-7.48 2.77-8.46 2.77-9.96C2.77-11.46 3.84-12.39 5.27-12.39M31.56-15.28L29.48-15.28L29.48-2.89L31.56-2.89M31.91-0.36L21.98-0.36L21.98-4.11L19.88-4.11L19.88 1.33L31.91 1.33M21.45-12.36L21.45-14.12L19.48-14.12L19.48-12.36C19.46-10.42 18.90-8.14 16.91-6.94L18.07-5.44C19.27-6.17 20.02-7.34 20.46-8.68C20.85-7.30 21.56-6.05 22.80-5.27C24-6.03 24.70-7.27 25.11-8.64C25.54-7.30 26.30-6.16 27.51-5.44L28.65-6.94C26.66-8.10 26.06-10.29 26.08-12.36L26.08-14.12L24.11-14.12L24.11-12.36C24.11-10.87 23.85-9.07 22.80-7.74C21.69-9.09 21.43-10.92 21.45-12.36M47.02-15.28L44.96-15.28L44.96 1.69L47.02 1.69L47.02-7.03L49.63-7.03L49.63-8.78L47.02-8.78M42.23-13.80L34.42-13.80L34.42-12.11L40.14-12.11L40.14-9.07L34.46-9.07L34.46-2.31L35.85-2.31C38.92-2.31 41.25-2.42 43.86-2.89L43.67-4.58C41.30-4.16 39.21-4.05 36.52-4.03L36.52-7.41L42.23-7.41M64.46-15.26L62.36-15.26L62.36-3.02L64.46-3.02M64.93-0.36L55.35-0.36L55.35-4.26L53.25-4.26L53.25 1.33L64.93 1.33M55.22-14.16C52.63-14.16 50.64-12.37 50.64-9.92C50.64-7.41 52.63-5.66 55.22-5.66C57.79-5.66 59.77-7.41 59.77-9.92C59.77-12.37 57.79-14.16 55.22-14.16M55.22-12.34C56.63-12.34 57.73-11.38 57.73-9.92C57.73-8.42 56.63-7.48 55.22-7.48C53.77-7.48 52.67-8.42 52.69-9.92C52.67-11.38 53.77-12.34 55.22-12.34"},"UNSEENLINE|15.000|500|0.000":{"m":{"x1":1.084,"x2":88.843,"y1":-10.752,"y2":0.176,"adv":89.678},"d":"M7.90-10.61L7.90-3.76C7.90-2.33 6.90-1.29 5.30-1.29C3.69-1.29 2.70-2.33 2.70-3.76L2.70-10.61L1.08-10.61L1.08-3.63C1.08-1.41 2.74 0.18 5.30 0.18C7.84 0.18 9.51-1.41 9.51-3.63L9.51-10.61M20.23-10.61L18.65-10.61L18.65-2.84L18.54-2.84L13.17-10.61L11.67-10.61L11.67 0L13.29 0L13.29-7.75L13.37-7.75L18.75 0L20.23 0M28.17-7.81L29.74-7.81C29.69-9.52 28.18-10.75 26.03-10.75C23.89-10.75 22.25-9.54 22.25-7.71C22.25-6.23 23.32-5.36 25.02-4.89L26.28-4.56C27.41-4.26 28.27-3.88 28.29-2.96C28.27-1.92 27.29-1.23 25.94-1.23C24.70-1.23 23.69-1.79 23.58-2.94L21.97-2.94C22.08-1.01 23.57 0.18 25.94 0.18C28.45 0.18 29.87-1.14 29.88-2.93C29.87-4.85 28.18-5.60 26.82-5.92L25.80-6.20C24.96-6.40 23.86-6.78 23.86-7.79C23.86-8.70 24.68-9.36 25.99-9.36C27.20-9.36 28.07-8.79 28.17-7.81M31.61 0L38.32 0L38.32-1.39L33.22-1.39L33.22-4.63L37.91-4.63L37.91-6.01L33.22-6.01L33.22-9.21L38.26-9.21L38.26-10.61L31.61-10.61M40.24 0L46.95 0L46.95-1.39L41.85-1.39L41.85-4.63L46.54-4.63L46.54-6.01L41.85-6.01L41.85-9.21L46.89-9.21L46.89-10.61L40.24-10.61M57.42-10.61L55.84-10.61L55.84-2.84L55.74-2.84L50.36-10.61L48.87-10.61L48.87 0L50.48 0L50.48-7.75L50.57-7.75L55.94 0L57.42 0M59.59 0L65.99 0L65.99-1.39L61.20-1.39L61.20-10.61L59.59-10.61M69.26-10.61L67.65-10.61L67.65 0L69.26 0M79.97-10.61L78.38-10.61L78.38-2.84L78.28-2.84L72.91-10.61L71.41-10.61L71.41 0L73.02 0L73.02-7.75L73.11-7.75L78.49 0L79.97 0M82.13 0L88.84 0L88.84-1.39L83.75-1.39L83.75-4.63L88.43-4.63L88.43-6.01L83.75-6.01L83.75-9.21L88.78-9.21L88.78-10.61L82.13-10.61"},"보이지 않는 운명의 선을 읽습니다.|100.000|400|0.000":{"m":{"x1":3.516,"x2":1329.297,"y1":-78.906,"y2":8.105,"adv":1335.742},"d":"M83.01-9.57L46.78-9.57L46.78-28.32L73.24-28.32L73.24-72.75L65.72-72.75L65.72-57.03L20.61-57.03L20.61-72.75L12.89-72.75L12.89-28.32L39.26-28.32L39.26-9.57L3.52-9.57L3.52-3.22L83.01-3.22M20.61-34.57L20.61-50.78L65.72-50.78L65.72-34.57M161.52-78.91L153.81-78.91L153.81 8.11L161.52 8.11M115.33-72.17C102.34-72.07 93.16-60.35 93.16-41.89C93.16-23.44 102.34-11.72 115.33-11.72C128.22-11.72 137.50-23.44 137.50-41.89C137.50-60.35 128.22-72.07 115.33-72.17M115.33-65.33C124.02-65.23 130.08-56.05 130.08-41.89C130.08-27.73 124.02-18.55 115.33-18.55C106.64-18.55 100.59-27.73 100.59-41.89C100.59-56.05 106.64-65.23 115.33-65.33M207.42-52.25L207.42-63.57L228.13-63.57L228.13-69.92L179.20-69.92L179.20-63.57L199.71-63.57L199.71-52.25C199.61-37.21 188.77-20.80 176.37-14.84L180.96-8.79C190.87-13.77 199.61-24.85 203.71-37.60C207.71-25.59 216.50-15.58 226.66-10.94L230.96-16.99C218.16-22.56 207.42-37.50 207.42-52.25M247.95-78.91L240.23-78.91L240.23 7.91L247.95 7.91M312.11-73.93C299.12-73.93 289.45-65.62 289.55-53.91C289.45-42.09 299.12-33.89 312.11-33.79C325.10-33.89 334.67-42.09 334.67-53.91C334.67-65.62 325.10-73.93 312.11-73.93M312.11-67.48C320.70-67.48 327.15-61.72 327.15-53.91C327.15-45.90 320.70-40.14 312.11-40.14C303.61-40.14 296.97-45.90 297.07-53.91C296.97-61.72 303.61-67.48 312.11-67.48M355.76-78.91L348.14-78.91L348.14-35.45L355.76-35.45L355.76-52.93L368.85-52.93L368.85-59.28L355.76-59.28M304.59-26.07L297.17-26.07L297.17 5.57L301.27 5.57C306.93 5.57 315.14 5.27 323.63 2.44L322.46-3.71C316.31-1.66 309.62-0.93 304.59-0.78M364.45-25.68L346.39-25.68L346.39-33.40L338.87-33.40L338.87-25.68L320.61-25.68L320.61-19.73L364.45-19.73M342.48-16.80C332.91-16.80 326.27-12.01 326.37-4.49C326.27 3.03 332.91 7.71 342.48 7.71C351.95 7.71 358.69 3.03 358.79-4.49C358.69-12.01 351.95-16.80 342.48-16.80M342.48-11.23C347.95-11.23 351.76-8.50 351.76-4.49C351.76-0.39 347.95 2.25 342.48 2.25C337.11 2.25 333.20-0.39 333.20-4.49C333.20-8.50 337.11-11.23 342.48-11.23M444.53-52.54L392.68-52.54L392.68-75.68L385.06-75.68L385.06-46.39L444.53-46.39M453.71-34.57L374.22-34.57L374.22-28.32L453.71-28.32M445.02-0.59L392.19-0.59L392.19-19.43L384.57-19.43L384.57 5.76L445.02 5.76M565.23-34.77L485.74-34.77L485.74-28.42L522.27-28.42L522.27-10.64L529.98-10.64L529.98-28.42L565.23-28.42M556.35-0.49L503.71-0.49L503.71-19.34L496-19.34L496 6.05L556.35 6.05M525.39-76.66C506.84-76.56 494.73-69.92 494.73-59.18C494.73-48.44 506.84-41.89 525.39-41.89C543.95-41.89 555.96-48.44 555.96-59.18C555.96-69.92 543.95-76.56 525.39-76.66M525.39-70.41C538.87-70.41 547.85-66.11 547.85-59.18C547.85-52.44 538.87-48.14 525.39-48.14C511.91-48.14 502.83-52.44 502.93-59.18C502.83-66.11 511.91-70.41 525.39-70.41M644.24-78.91L636.52-78.91L636.52-64.75L616.21-64.75L616.21-72.27L576.37-72.27L576.37-33.69L616.21-33.69L616.21-41.11L636.52-41.11L636.52-27.44L644.24-27.44M583.98-66.02L608.69-66.02L608.69-39.94L583.98-39.94M615.43-24.90C597.36-24.90 586.33-18.95 586.33-8.50C586.33 1.86 597.36 7.71 615.43 7.71C633.50 7.71 644.53 1.86 644.53-8.50C644.53-18.95 633.50-24.90 615.43-24.90M615.43-18.95C628.71-18.85 636.91-15.04 636.91-8.50C636.91-2.25 628.71 1.66 615.43 1.66C602.15 1.66 593.85-2.25 593.95-8.50C593.85-15.04 602.15-18.85 615.43-18.95M616.21-47.56L616.21-58.40L636.52-58.40L636.52-47.56M687.11-72.56C673.44-72.56 663.57-64.26 663.67-52.15C663.57-40.04 673.44-31.74 687.11-31.74C700.78-31.74 710.45-40.04 710.45-52.15C710.45-64.26 700.78-72.56 687.11-72.56M687.11-65.82C696.29-65.82 702.93-60.25 702.93-52.15C702.93-44.04 696.29-38.48 687.11-38.48C677.83-38.48 671.09-44.04 671.19-52.15C671.09-60.25 677.83-65.82 687.11-65.82M729.88-78.91L722.27-78.91L722.27 8.11L729.88 8.11M659.18-17.58L660.25-11.04C675.88-11.04 697.27-11.13 717.09-14.84L716.50-20.51C697.27-17.68 675.20-17.58 659.18-17.58M799.90-62.50L799.90-73.54L792.38-73.54L792.38-62.79C792.29-49.41 783.30-37.30 770.31-32.52L774.41-26.27C784.67-30.37 792.58-38.72 796.29-49.22C800-39.79 807.57-32.23 817.09-28.42L821.39-34.37C808.69-38.96 799.90-50.39 799.90-62.50M842.19-78.81L834.47-78.81L834.47-58.40L815.14-58.40L815.14-51.95L834.47-51.95L834.47-13.77L842.19-13.77M844.14-0.39L793.75-0.39L793.75-21.19L786.04-21.19L786.04 6.05L844.14 6.05M896.19-77.34C876.86-77.34 865.43-72.07 865.43-62.40C865.43-52.54 876.86-47.27 896.19-47.17C915.53-47.27 926.86-52.54 926.86-62.40C926.86-72.07 915.53-77.34 896.19-77.34M896.19-71.58C910.55-71.58 919.04-68.07 919.04-62.40C919.04-56.35 910.55-53.03 896.19-53.03C881.74-53.03 873.34-56.35 873.44-62.40C873.34-68.07 881.74-71.58 896.19-71.58M935.74-41.31L856.64-41.31L856.64-35.06L935.74-35.06M925.59-27.54L866.21-27.54L866.21-21.68L918.07-21.68L918.07-13.77L866.41-13.77L866.41 6.93L928.22 6.93L928.22 0.88L874.02 0.88L874.02-8.11L925.59-8.11M1039.75-78.91L1032.23-78.91L1032.23-32.62L1039.75-32.62M1008.01-28.91L979.20-28.91L979.20-22.95L1000.59-22.95L1000.59-14.55L979.30-14.55L979.30 6.74L984.57 6.74C997.27 6.74 1004.98 6.64 1014.84 4.79L1014.06-1.07C1005.13 0.49 997.95 0.73 986.72 0.78L986.72-8.89L1008.01-8.89M1039.75-28.91L1011.91-28.91L1011.91-22.56L1032.23-22.56L1032.23 7.23L1039.75 7.23M992.77-74.90C979.59-74.90 970.21-66.89 970.21-55.47C970.21-43.95 979.59-35.94 992.77-35.94C1005.76-35.94 1015.23-43.95 1015.23-55.47C1015.23-66.89 1005.76-74.90 992.77-74.90M992.77-68.46C1001.37-68.55 1007.81-63.09 1007.81-55.47C1007.81-47.75 1001.37-42.29 992.77-42.29C984.08-42.29 977.64-47.75 977.73-55.47C977.64-63.09 984.08-68.55 992.77-68.46M1072.27-26.76L1064.65-26.76L1064.65 6.74L1123.34 6.74L1123.34-26.76L1115.63-26.76L1115.63-16.60L1072.27-16.60M1072.27 0.59L1072.27-10.55L1115.63-10.55L1115.63 0.59M1133.69-39.26L1054.59-39.26L1054.59-32.91L1133.69-32.91M1098.14-73.83L1098.14-77.93L1090.23-77.93L1090.23-73.83C1090.23-62.79 1074.51-53.61 1059.08-51.56L1062.01-45.41C1075.39-47.41 1088.67-54.25 1094.24-64.06C1099.71-54.30 1112.89-47.41 1126.37-45.41L1129.20-51.56C1113.96-53.52 1098.14-63.09 1098.14-73.83M1212.60-78.91L1204.98-78.91L1204.98 7.91L1212.60 7.91M1154.20-70.31L1146.68-70.31L1146.68-14.45L1153.71-14.45C1167.58-14.45 1181.35-15.53 1196.78-18.75L1195.70-25.29C1181.15-22.22 1167.43-21.14 1154.20-21.09M1294.63-78.91L1287.01-78.91L1287.01 8.11L1294.63 8.11L1294.63-38.09L1309.18-38.09L1309.18-44.53L1294.63-44.53M1271.78-70.41L1231.25-70.41L1231.25-13.67L1238.09-13.67C1254.59-13.67 1266.02-14.16 1279.59-16.60L1278.61-23.24C1265.72-20.85 1254.59-20.12 1238.87-20.12L1238.87-64.06L1271.78-64.06M1323.05 0.59C1326.46 0.59 1329.30-2.25 1329.30-5.76C1329.30-9.18 1326.46-12.01 1323.05-12.01C1319.63-12.01 1316.70-9.18 1316.80-5.76C1316.70-2.25 1319.63 0.59 1323.05 0.59"},"보이지 않는 운명의 선을 읽습니다.|20.780|400|0.000":{"m":{"x1":0.731,"x2":276.231,"y1":-16.397,"y2":1.684,"adv":277.57},"d":"M17.25-1.99L9.72-1.99L9.72-5.89L15.22-5.89L15.22-15.12L13.66-15.12L13.66-11.85L4.28-11.85L4.28-15.12L2.68-15.12L2.68-5.89L8.16-5.89L8.16-1.99L0.73-1.99L0.73-0.67L17.25-0.67M4.28-7.18L4.28-10.55L13.66-10.55L13.66-7.18M33.56-16.40L31.96-16.40L31.96 1.68L33.56 1.68M23.97-15C21.27-14.98 19.36-12.54 19.36-8.71C19.36-4.87 21.27-2.44 23.97-2.44C26.64-2.44 28.57-4.87 28.57-8.71C28.57-12.54 26.64-14.98 23.97-15M23.97-13.58C25.77-13.56 27.03-11.65 27.03-8.71C27.03-5.76 25.77-3.86 23.97-3.86C22.16-3.86 20.90-5.76 20.90-8.71C20.90-11.65 22.16-13.56 23.97-13.58M43.10-10.86L43.10-13.21L47.40-13.21L47.40-14.53L37.24-14.53L37.24-13.21L41.50-13.21L41.50-10.86C41.48-7.73 39.23-4.32 36.65-3.08L37.60-1.83C39.66-2.86 41.48-5.16 42.33-7.81C43.16-5.32 44.99-3.24 47.10-2.27L47.99-3.53C45.33-4.69 43.10-7.79 43.10-10.86M51.52-16.40L49.92-16.40L49.92 1.64L51.52 1.64M64.86-15.36C62.16-15.36 60.15-13.64 60.17-11.20C60.15-8.75 62.16-7.04 64.86-7.02C67.56-7.04 69.54-8.75 69.54-11.20C69.54-13.64 67.56-15.36 64.86-15.36M64.86-14.02C66.64-14.02 67.98-12.83 67.98-11.20C67.98-9.54 66.64-8.34 64.86-8.34C63.09-8.34 61.71-9.54 61.73-11.20C61.71-12.83 63.09-14.02 64.86-14.02M73.93-16.40L72.35-16.40L72.35-7.37L73.93-7.37L73.93-11L76.65-11L76.65-12.32L73.93-12.32M63.29-5.42L61.75-5.42L61.75 1.16L62.60 1.16C63.78 1.16 65.49 1.10 67.25 0.51L67.01-0.77C65.73-0.34 64.34-0.19 63.29-0.16M75.73-5.34L71.98-5.34L71.98-6.94L70.42-6.94L70.42-5.34L66.62-5.34L66.62-4.10L75.73-4.10M71.17-3.49C69.18-3.49 67.80-2.50 67.82-0.93C67.80 0.63 69.18 1.60 71.17 1.60C73.14 1.60 74.54 0.63 74.56-0.93C74.54-2.50 73.14-3.49 71.17-3.49M71.17-2.33C72.30-2.33 73.10-1.77 73.10-0.93C73.10-0.08 72.30 0.47 71.17 0.47C70.05 0.47 69.24-0.08 69.24-0.93C69.24-1.77 70.05-2.33 71.17-2.33M92.37-10.92L81.60-10.92L81.60-15.73L80.02-15.73L80.02-9.64L92.37-9.64M94.28-7.18L77.76-7.18L77.76-5.89L94.28-5.89M92.48-0.12L81.50-0.12L81.50-4.04L79.91-4.04L79.91 1.20L92.48 1.20M117.46-7.22L100.94-7.22L100.94-5.91L108.53-5.91L108.53-2.21L110.13-2.21L110.13-5.91L117.46-5.91M115.61-0.10L104.67-0.10L104.67-4.02L103.07-4.02L103.07 1.26L115.61 1.26M109.18-15.93C105.32-15.91 102.81-14.53 102.81-12.30C102.81-10.07 105.32-8.71 109.18-8.71C113.03-8.71 115.53-10.07 115.53-12.30C115.53-14.53 113.03-15.91 109.18-15.93M109.18-14.63C111.98-14.63 113.84-13.74 113.84-12.30C113.84-10.90 111.98-10 109.18-10C106.38-10 104.49-10.90 104.51-12.30C104.49-13.74 106.38-14.63 109.18-14.63M133.87-16.40L132.27-16.40L132.27-13.45L128.05-13.45L128.05-15.02L119.77-15.02L119.77-7L128.05-7L128.05-8.54L132.27-8.54L132.27-5.70L133.87-5.70M121.35-13.72L126.49-13.72L126.49-8.30L121.35-8.30M127.89-5.17C124.13-5.17 121.84-3.94 121.84-1.77C121.84 0.39 124.13 1.60 127.89 1.60C131.64 1.60 133.93 0.39 133.93-1.77C133.93-3.94 131.64-5.17 127.89-5.17M127.89-3.94C130.65-3.92 132.35-3.13 132.35-1.77C132.35-0.47 130.65 0.34 127.89 0.34C125.13 0.34 123.40-0.47 123.42-1.77C123.40-3.13 125.13-3.92 127.89-3.94M128.05-9.88L128.05-12.14L132.27-12.14L132.27-9.88M142.78-15.08C139.94-15.08 137.89-13.35 137.91-10.84C137.89-8.32 139.94-6.60 142.78-6.60C145.62-6.60 147.63-8.32 147.63-10.84C147.63-13.35 145.62-15.08 142.78-15.08M142.78-13.68C144.69-13.68 146.07-12.52 146.07-10.84C146.07-9.15 144.69-8 142.78-8C140.85-8 139.45-9.15 139.47-10.84C139.45-12.52 140.85-13.68 142.78-13.68M151.67-16.40L150.09-16.40L150.09 1.68L151.67 1.68M136.98-3.65L137.20-2.29C140.45-2.29 144.89-2.31 149.01-3.08L148.89-4.26C144.89-3.67 140.31-3.65 136.98-3.65M166.22-12.99L166.22-15.28L164.66-15.28L164.66-13.05C164.64-10.27 162.77-7.75 160.07-6.76L160.92-5.46C163.06-6.31 164.70-8.05 165.47-10.23C166.24-8.27 167.81-6.70 169.79-5.91L170.69-7.14C168.05-8.10 166.22-10.47 166.22-12.99M175.01-16.38L173.41-16.38L173.41-12.14L169.39-12.14L169.39-10.80L173.41-10.80L173.41-2.86L175.01-2.86M175.41-0.08L164.94-0.08L164.94-4.40L163.34-4.40L163.34 1.26L175.41 1.26M186.23-16.07C182.21-16.07 179.84-14.98 179.84-12.97C179.84-10.92 182.21-9.82 186.23-9.80C190.25-9.82 192.60-10.92 192.60-12.97C192.60-14.98 190.25-16.07 186.23-16.07M186.23-14.87C189.21-14.87 190.98-14.14 190.98-12.97C190.98-11.71 189.21-11.02 186.23-11.02C183.23-11.02 181.48-11.71 181.50-12.97C181.48-14.14 183.23-14.87 186.23-14.87M194.45-8.58L178.01-8.58L178.01-7.29L194.45-7.29M192.34-5.72L180-5.72L180-4.51L190.78-4.51L190.78-2.86L180.04-2.86L180.04 1.44L192.89 1.44L192.89 0.18L181.62 0.18L181.62-1.68L192.34-1.68M216.06-16.40L214.50-16.40L214.50-6.78L216.06-6.78M209.47-6.01L203.48-6.01L203.48-4.77L207.92-4.77L207.92-3.02L203.50-3.02L203.50 1.40L204.60 1.40C207.23 1.40 208.84 1.38 210.89 0.99L210.72-0.22C208.87 0.10 207.38 0.15 205.04 0.16L205.04-1.85L209.47-1.85M216.06-6.01L210.28-6.01L210.28-4.69L214.50-4.69L214.50 1.50L216.06 1.50M206.30-15.56C203.56-15.56 201.61-13.90 201.61-11.53C201.61-9.13 203.56-7.47 206.30-7.47C209-7.47 210.97-9.13 210.97-11.53C210.97-13.90 209-15.56 206.30-15.56M206.30-14.23C208.09-14.25 209.43-13.11 209.43-11.53C209.43-9.92 208.09-8.79 206.30-8.79C204.49-8.79 203.15-9.92 203.18-11.53C203.15-13.11 204.49-14.25 206.30-14.23M222.82-5.56L221.24-5.56L221.24 1.40L233.43 1.40L233.43-5.56L231.83-5.56L231.83-3.45L222.82-3.45M222.82 0.12L222.82-2.19L231.83-2.19L231.83 0.12M235.58-8.16L219.15-8.16L219.15-6.84L235.58-6.84M228.20-15.34L228.20-16.19L226.55-16.19L226.55-15.34C226.55-13.05 223.29-11.14 220.08-10.71L220.69-9.44C223.47-9.85 226.23-11.27 227.38-13.31C228.52-11.28 231.26-9.85 234.06-9.44L234.65-10.71C231.48-11.12 228.20-13.11 228.20-15.34M251.98-16.40L250.40-16.40L250.40 1.64L251.98 1.64M239.84-14.61L238.28-14.61L238.28-3L239.74-3C242.63-3 245.49-3.23 248.69-3.90L248.47-5.26C245.45-4.62 242.59-4.39 239.84-4.38M269.03-16.40L267.44-16.40L267.44 1.68L269.03 1.68L269.03-7.91L272.05-7.91L272.05-9.25L269.03-9.25M264.28-14.63L255.86-14.63L255.86-2.84L257.28-2.84C260.71-2.84 263.08-2.94 265.90-3.45L265.70-4.83C263.02-4.33 260.71-4.18 257.44-4.18L257.44-13.31L264.28-13.31M274.93 0.12C275.64 0.12 276.23-0.47 276.23-1.20C276.23-1.91 275.64-2.50 274.93-2.50C274.22-2.50 273.61-1.91 273.63-1.20C273.61-0.47 274.22 0.12 274.93 0.12"},"YEAR|5.500|600|0.880":{"m":{"x1":0.091,"x2":16.696,"y1":-3.889,"y2":0,"adv":17.678},"d":"M0.09-3.89L1.51-1.46L1.51 0L2.21 0L2.21-1.46L3.62-3.89L2.83-3.89L1.87-2.17L1.84-2.17L0.88-3.89M4.95 0L7.49 0L7.49-0.59L5.65-0.59L5.65-1.65L7.35-1.65L7.35-2.24L5.65-2.24L5.65-3.30L7.48-3.30L7.48-3.89L4.95-3.89M9.53 0L9.85-0.96L11.32-0.96L11.64 0L12.38 0L11.01-3.89L10.15-3.89L8.78 0M10.04-1.53L10.56-3.09L10.60-3.09L11.13-1.53M13.73 0L14.42 0L14.42-1.42L15.15-1.42L15.92 0L16.70 0L15.86-1.54C16.31-1.73 16.56-2.12 16.56-2.65C16.56-3.39 16.08-3.89 15.19-3.89L13.73-3.89M14.42-2.01L14.42-3.30L15.08-3.30C15.61-3.30 15.84-3.06 15.84-2.65C15.84-2.23 15.61-2.01 15.08-2.01"},"MONTH|5.500|600|0.880":{"m":{"x1":0.36,"x2":23.372,"y1":-3.942,"y2":0.054,"adv":24.611},"d":"M0.36-3.89L0.36 0L1.04 0L1.04-2.69L1.07-2.69L2.15-0.01L2.65-0.01L3.73-2.67L3.77-2.67L3.77 0L4.44 0L4.44-3.89L3.58-3.89L2.42-1.06L2.37-1.06L1.22-3.89M9.51-1.94C9.51-3.20 8.74-3.94 7.72-3.94C6.70-3.94 5.94-3.20 5.94-1.94C5.94-0.69 6.70 0.05 7.72 0.05C8.74 0.05 9.51-0.69 9.51-1.94M8.80-1.94C8.80-1.06 8.36-0.57 7.72-0.57C7.09-0.57 6.64-1.06 6.64-1.94C6.64-2.83 7.09-3.31 7.72-3.31C8.36-3.31 8.80-2.83 8.80-1.94M14.20-3.89L13.51-3.89L13.51-1.23L13.47-1.23L11.64-3.89L11.01-3.89L11.01 0L11.71 0L11.71-2.66L11.74-2.66L13.58 0L14.20 0M15.63-3.30L16.84-3.30L16.84 0L17.53 0L17.53-3.30L18.73-3.30L18.73-3.89L15.63-3.89M20.16 0L20.86 0L20.86-1.65L22.67-1.65L22.67 0L23.37 0L23.37-3.89L22.67-3.89L22.67-2.24L20.86-2.24L20.86-3.89L20.16-3.89"},"DAY|5.500|600|0.880":{"m":{"x1":0.36,"x2":13.018,"y1":-3.889,"y2":0,"adv":13.989},"d":"M1.68 0C2.86 0 3.57-0.74 3.57-1.95C3.57-3.16 2.86-3.89 1.70-3.89L0.36-3.89L0.36 0M1.06-0.61L1.06-3.28L1.67-3.28C2.45-3.28 2.87-2.84 2.87-1.95C2.87-1.05 2.45-0.61 1.64-0.61M5.56 0L5.88-0.96L7.35-0.96L7.67 0L8.42 0L7.04-3.89L6.18-3.89L4.81 0M6.07-1.53L6.59-3.09L6.63-3.09L7.16-1.53M9.49-3.89L10.91-1.46L10.91 0L11.61 0L11.61-1.46L13.02-3.89L12.23-3.89L11.27-2.17L11.23-2.17L10.28-3.89"},"HOUR|5.500|600|0.880":{"m":{"x1":0.36,"x2":17.872,"y1":-3.942,"y2":0.059,"adv":18.854},"d":"M0.36 0L1.06 0L1.06-1.65L2.87-1.65L2.87 0L3.57 0L3.57-3.89L2.87-3.89L2.87-2.24L1.06-2.24L1.06-3.89L0.36-3.89M8.64-1.94C8.64-3.20 7.88-3.94 6.86-3.94C5.84-3.94 5.07-3.20 5.07-1.94C5.07-0.69 5.84 0.05 6.86 0.05C7.88 0.05 8.64-0.69 8.64-1.94M7.94-1.94C7.94-1.06 7.49-0.57 6.86-0.57C6.22-0.57 5.78-1.06 5.78-1.94C5.78-2.83 6.22-3.31 6.86-3.31C7.49-3.31 7.94-2.83 7.94-1.94M12.60-3.89L12.60-1.41C12.60-0.92 12.26-0.56 11.72-0.56C11.19-0.56 10.84-0.92 10.84-1.41L10.84-3.89L10.14-3.89L10.14-1.35C10.14-0.52 10.77 0.06 11.72 0.06C12.67 0.06 13.30-0.52 13.30-1.35L13.30-3.89M14.90 0L15.60 0L15.60-1.42L16.33-1.42L17.09 0L17.87 0L17.03-1.54C17.49-1.73 17.73-2.12 17.73-2.65C17.73-3.39 17.25-3.89 16.36-3.89L14.90-3.89M15.60-2.01L15.60-3.30L16.26-3.30C16.78-3.30 17.02-3.06 17.02-2.65C17.02-2.23 16.78-2.01 16.26-2.01"}};
  var key = function (t, s, w, k) { return t + '|' + (+s).toFixed(3) + '|' + w + '|' + (+k).toFixed(3); };
  var none = { x1: 0, x2: 0, y1: 0, y2: 0, adv: 0 };
  var done = false, stage = host.querySelector('.unln-intro-stage');
  function finish() {
    if (done) return; done = true;
    try { sessionStorage.setItem('unln-intro', '1'); sessionStorage.setItem('unln-start-seen', '1'); } catch (e) {}
    host.classList.add('out'); document.documentElement.classList.remove('unln-intro-on');
    setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 800);
  }
  if (!E || !stage) { finish(); return; }
  var scene = E.createScene(S, A, { measure: function (t, s, w, k) { var r = TB[key(t, s, w, k)]; return r ? r.m : none; }, textPath: function (t, s, w, k) { var r = TB[key(t, s, w, k)]; return r ? r.d : ''; } });
  var end = scene.T.fadeOut[0], t0 = null;
  function size() { return { W: Math.max(320, window.innerWidth), H: Math.max(320, window.innerHeight) }; }
  function tick(now) {
    if (done) return; if (t0 === null) t0 = now;
    var t = Math.min(end, (now - t0) / 1000);
    stage.innerHTML = scene.frame(t, size());
    if (t >= end) { setTimeout(finish, 150); return; }
    requestAnimationFrame(tick);
  }
  host.addEventListener('click', finish);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish(); });
  requestAnimationFrame(tick);
})();
