const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("a")];
const sections = [...document.querySelectorAll("section")];

function updateNavigation() {
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
  const current = atBottom ? sections.at(-1) :
    sections.findLast(section => section.getBoundingClientRect().top <= 165) || sections[0];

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