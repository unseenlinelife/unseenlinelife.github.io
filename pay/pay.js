// 신청서 주소(apply-config.js)가 비어 있으면 신청 단추를 유료 신청 구글폼으로 바꾼다
(function () { var a = document.getElementById('pay-apply'); if (!a || String(window.UNLN_APPLY_ENDPOINT || '').trim()) return; a.href = 'https://forms.gle/LT7Sj8zkS6gv2QLr5'; a.target = '_blank'; a.rel = 'noopener noreferrer'; })();
