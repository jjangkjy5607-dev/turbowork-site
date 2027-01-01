// 첫 화면 작품 벽: 분야 단추를 누르면 그 분야 작품만 모아 보여 준다. 다시 누르거나 '전체'면 흐르는 벽으로 돌아간다.
(() => {
  const wall = document.querySelector(".built");
  if (!wall) return;
  const btns = [...wall.querySelectorAll(".kinds button")];
  const show = (k) => {
    wall.classList.toggle("filtered", k !== "");
    wall.querySelectorAll("figure").forEach((f) => f.classList.toggle("off", k !== "" && !f.dataset.k.split(" ").includes(k)));
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
  };
  btns.forEach((b) => b.addEventListener("click", () => show(b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.k)));
})();
