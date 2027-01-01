// 첫 화면 '실제 실행 다시 보기': 단계 점등·빛줄기·판정 배지를 순서대로 바꾼다. 움직임 줄이기면 마지막 장면에서 멈춘다.
(() => {
  const box = document.querySelector(".rp[data-replay]");
  if (!box) return;
  const nodes = [...box.querySelectorAll(".rp-n")];
  const lines = [...box.querySelectorAll(".rp-log li")];
  const badge = box.querySelector(".rp-badge");
  const beam = box.querySelector(".rp-beam");
  const words = box.dataset.words ? box.dataset.words.split("|") : ["BUILDING", "AUDIT: FAIL", "PATCHING", "AUDIT: PASS", "COMMITTED"];
  const hold = [1700, 2300, 1700, 2000, 3000]; // rate-limit: 장면마다 머무는 시간(ms), 한 바퀴 약 10.7초
  const show = (p) => {
    if (p === 0) { box.classList.add("rp-reset"); requestAnimationFrame(() => requestAnimationFrame(() => box.classList.remove("rp-reset"))); } // 한 바퀴가 끝나면 거꾸로 감기 없이 처음 장면으로 바로 넘어간다
    box.dataset.p = String(p);
    badge.textContent = words[p];
    beam.style.setProperty("--f", String(p / 4));
    nodes.forEach((n, i) => {
      n.classList.toggle("on", i === p && i !== 1 && i !== 3 && i !== 4);
      n.classList.toggle("done", i < p);
      n.classList.toggle("fail", i === 1 && p >= 1);
      n.classList.toggle("pass", (i === 3 && p >= 3) || (i === 4 && p === 4));
    });
    lines.forEach((l, i) => { l.classList.toggle("show", i <= p); l.classList.toggle("now", i === p); });
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { show(4); return; }
  let p = 0, timer = 0, visible = true;
  const tick = () => { show(p); timer = setTimeout(() => { p = (p + 1) % 5; if (visible) tick(); }, hold[p]); }; // rate-limit: 다음 장면 예약
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((es) => {
      const now = es[es.length - 1].isIntersecting;
      if (now && !visible) { visible = true; tick(); }
      else if (!now) { visible = false; clearTimeout(timer); }
    }).observe(box);
  }
  tick();
})();
