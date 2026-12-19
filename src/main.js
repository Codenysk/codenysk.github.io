const menu = document.querySelector(".menu");
const close = () => {
  menu.open = false;
};
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) close();
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) close();
});
document.addEventListener("focusin", (event) => {
  if (!menu.contains(event.target)) close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    close();
    menu.querySelector("summary").focus();
  }
});
const sections = [...document.querySelectorAll("main section[id],footer")];
const nav = [...document.querySelectorAll("nav a")];
function updateSection() {
  const current = sections.findLast(
    (s) => s.getBoundingClientRect().top <= innerHeight * 0.38,
  );
  for (const link of nav) {
    const active =
      link.hash === "#" + current?.id ||
      (link.hash === "#work" && location.pathname.startsWith("/work/"));
    if (active && !link.hasAttribute("aria-current"))
      link.setAttribute("aria-current", "location");
    else if (!active) link.removeAttribute("aria-current");
  }
}
let frame;
function onScroll() {
  if (!frame)
    frame = requestAnimationFrame(() => {
      updateSection();
      frame = null;
    });
}
window.addEventListener("pageshow", () => {
  updateSection();
  window.addEventListener("scroll", onScroll, { passive: true });
});
window.addEventListener("pagehide", () => {
  window.removeEventListener("scroll", onScroll);
  cancelAnimationFrame(frame);
  frame = null;
});
