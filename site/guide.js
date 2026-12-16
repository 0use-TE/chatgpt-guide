function showSection() {
  if (location.hash) return;
  const id = new URLSearchParams(location.search).get("section");
  const target = document.getElementById(id);
  if (target?.matches("article section, #screen")) {
    if (id === "blender") target.querySelector("details").open = true;
    target.scrollIntoView();
  }
}

showSection();

async function copyText(event) {
  const question = document.getElementById(event.currentTarget.dataset.copy);
  const feedback = event.currentTarget.nextElementSibling;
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
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", copyText);
}
