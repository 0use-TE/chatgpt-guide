const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("a")];
const sections = [...document.querySelectorAll("section")];

function updateNavigation() {
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
  const current = atBottom ? sections.at(-1) :
    sections.findLast(section => section.getBoundingClientRect().top <= parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 4) || sections[0];

  for (const link of links) {
    const active = link.hash === "#" + current.id;
    if (active && !link.classList.contains("active")) {
      nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    }
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", updateNavigation, {passive: true});
window.addEventListener("resize", updateNavigation);
updateNavigation();
document.querySelector("#copy")?.addEventListener("click", async () => {
  const question = document.querySelector("#question");
  const feedback = document.querySelector("[role=status]");
  try {
    await navigator.clipboard.writeText(question.innerText);
    feedback.textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(question);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    feedback.textContent = "已选中，请手动复制";
  }
});