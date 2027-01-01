// 언어 전환: 고른 언어를 기억만 하고, 자동으로 다른 주소로 보내지는 않는다(검색엔진 색인 보호).
(() => {
  document.querySelectorAll("a[data-lang]").forEach((a) => a.addEventListener("click", () => {
    try { localStorage.setItem("tw-lang", a.dataset.lang); } catch (e) { /* 저장 불가 환경은 무시 */ }
  }));
})();
