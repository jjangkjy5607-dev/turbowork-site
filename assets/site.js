// 터보워크 공통 머리·바닥글. 페이지 언어(html lang)에 맞춰 같은 메뉴를 모든 페이지에 붙인다.
(() => {
  const en = (document.documentElement.lang || "ko").toLowerCase().startsWith("en");
  const home = en ? "/en/" : "/";
  const T = en
    ? { nav: [["Solutions", home + "#industries"], ["Work", home + "#built"], ["How we work", home + "#how"], ["Methodology", "/en/harness/"], ["AI Team", "/team/"], ["Wiki", "/wiki/"]],
        cta: "Contact", tag: "Forward-deployed AI engineering", menu: "Menu",
        cols: [["Company", [["About", home + "#team"], ["AI Team", "/team/"], ["Resume", "/resume/en/"]]],
               ["Resources", [["Methodology", "/en/harness/"], ["Wiki (Korean)", "/wiki/"], ["Privacy", "/privacy/"]]],
               ["Contact", [["contact@turbowork.kr", "mailto:contact@turbowork.kr"], ["LinkedIn", "https://www.linkedin.com/in/taejin-eom-594b6244b/"], ["GitHub", "https://github.com/jjangkjy5607-dev"]]]],
        biz: "TJ Soft (Turbowork) · Business reg. 208-08-97463 · Daejeon, Republic of Korea · NVIDIA Inception member" }
    : { nav: [["솔루션", home + "#industries"], ["만든 것", home + "#built"], ["일하는 방식", home + "#how"], ["방법론", "/harness/"], ["AI 팀", "/team/"], ["위키", "/wiki/"]],
        cta: "도입 문의", tag: "기업 현장에 들어가는 AI 엔지니어링", menu: "메뉴",
        cols: [["회사", [["회사 소개", home + "#team"], ["AI 팀", "/team/"], ["대표 이력", "/resume/"]]],
               ["자료", [["방법론", "/harness/"], ["터보워크 위키", "/wiki/"], ["개인정보처리방침", "/privacy/"]]],
               ["문의", [["contact@turbowork.kr", "mailto:contact@turbowork.kr"], ["LinkedIn", "https://www.linkedin.com/in/taejin-eom-594b6244b/"], ["GitHub", "https://github.com/jjangkjy5607-dev"]]]],
        biz: "티제이소프트(터보워크) · 대표 엄태진 · 사업자등록번호 208-08-97463 · 대전광역시 · NVIDIA Inception 회원사" };
  const here = location.pathname;
  // 같은 쪽의 다른 언어판. 짝이 없으면 그 언어의 첫 화면으로 간다.
  const PAIRS = [["/", "/en/"], ["/harness/", "/en/harness/"], ["/resume/", "/resume/en/"]];
  const pair = PAIRS.find(([k, e]) => here === k || here === k + "index.html" || here === e || here === e + "index.html");
  const koUrl = pair ? pair[0] : (en ? "/" : here), enUrl = pair ? pair[1] : (en ? here : "/en/");
  const links = T.nav.map(([t, h]) => `<a href="${h}"${h !== home && here.startsWith(h.split("#")[0]) && h.split("#")[0] !== home ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  const header = document.createElement("header");
  header.className = "tw-nav" + (document.body.dataset.nav === "over" ? " over" : "");
  header.innerHTML = `<a class="tw-logo" href="${home}">Turbowork</a><nav aria-label="${T.menu}">${links}</nav>
    <div class="tw-right"><span class="tw-lang"><a href="${koUrl}" lang="ko" data-lang="ko"${en ? "" : ' aria-current="true"'}>한국어</a><a href="${enUrl}" lang="en" data-lang="en"${en ? ' aria-current="true"' : ""}>EN</a></span>
    <a class="tw-btn sm solid" href="mailto:contact@turbowork.kr">${T.cta}</a><button class="tw-menu" aria-label="${T.menu}" aria-expanded="false">☰</button></div>`;
  const slot = document.getElementById("tw-nav");
  slot ? slot.replaceWith(header) : document.body.prepend(header);

  const foot = document.createElement("footer");
  foot.className = "tw-foot";
  foot.innerHTML = `<div class="cols"><div class="brand"><b>Turbowork</b><p>${T.tag}</p></div>` +
    T.cols.map(([h, items]) => `<div><h4>${h}</h4>${items.map(([t, u]) => `<a href="${u}"${u.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`).join("")}</div>`).join("") +
    `</div><p class="biz">${T.biz}</p>`;
  const fslot = document.getElementById("tw-foot");
  fslot ? fslot.replaceWith(foot) : document.body.append(foot);

  const btn = header.querySelector(".tw-menu");
  btn.addEventListener("click", () => { const o = header.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  header.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", () => header.classList.remove("open")));
  if (header.classList.contains("over")) {
    const f = () => header.classList.toggle("solid", scrollY > 40);
    addEventListener("scroll", f, { passive: true }); f();
  }
  header.querySelectorAll("a[data-lang]").forEach((a) => a.addEventListener("click", () => {
    try { localStorage.setItem("tw-lang", a.dataset.lang); } catch (e) { /* 저장 불가 환경은 무시 */ }
  }));
})();
