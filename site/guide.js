const proxyPort = document.querySelector("#proxy-port");
if (proxyPort) {
  const output = document.querySelector("#proxy-config");
  const copyButton = document.querySelector('[data-copy="proxy-config"]');
  const error = document.querySelector("#port-error");
  function updateProxyConfig() {
    const value = proxyPort.value.trim();
    const port = Number(value);
    const valid = /^[0-9]{1,5}$/.test(value) && port >= 1 && port <= 65535;
    proxyPort.setAttribute("aria-invalid", String(!valid));
    error.hidden = valid;
    copyButton.disabled = !valid;
    copyButton.nextElementSibling.textContent = "";
    output.textContent = valid ? [
      'HTTP_PROXY="http://127.0.0.1:' + port + '"',
      'HTTPS_PROXY="http://127.0.0.1:' + port + '"',
      'NO_PROXY="localhost,127.0.0.1,::1"'
    ].join("\n") : "";
  }
  proxyPort.addEventListener("input", updateProxyConfig);
  updateProxyConfig();
}

const sections = [...document.querySelectorAll("article section[id]")];
const notice = document.createElement("div");
notice.className = "copy-notice";
notice.setAttribute("role", "status");
document.body.append(notice);
let noticeTimer;

function sectionUrl(id) {
  const url = new URL(location.href);
  url.hash = "";
  if (id) url.searchParams.set("section", id);
  else url.searchParams.delete("section");
  return url;
}

async function copyLink(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const url = event.currentTarget.href;
  try {
    await navigator.clipboard.writeText(url);
    notice.textContent = "章节链接已复制";
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { notice.textContent = ""; }, 1800);
  } catch {
    window.prompt("复制章节链接", url);
  }
}

for (const section of sections) {
  const heading = section.querySelector("h2");
  const link = document.createElement("a");
  link.href = sectionUrl(section.id);
  link.className = "section-link";
  link.title = "复制章节链接";
  link.setAttribute("aria-label", "复制章节链接：" + heading.textContent);
  link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/></svg>';
  link.addEventListener("click", copyLink);
  heading.append(link);
}

function showSection() {
  if (location.hash) return;
  const id = new URLSearchParams(location.search).get("section");
  const target = document.getElementById(id);
  if (target?.matches("article section, #screen")) {
    if (id === "blender") target.querySelector("details").open = true;
    target.scrollIntoView();
  }
}

let lastY = window.scrollY;
function restoreSection() {
  showSection();
  lastY = window.scrollY;
}
if (window.integrationsReady) {
  window.integrationsReady.then(restoreSection);
} else {
  restoreSection();
}
function syncSection() {
  if (window.scrollY === lastY) return;
  lastY = window.scrollY;
  const header = document.querySelector("header").offsetHeight;
  const remaining = document.documentElement.scrollHeight - innerHeight - lastY;
  // Move the reading line down near the end so short final sections can become active.
  const line = Math.max(header + 48, innerHeight - remaining * 2 - 12);
  const current = lastY > 0 && sections.findLast(section => section.getBoundingClientRect().top <= line);
  const url = sectionUrl(current?.id);
  if (url.href !== location.href) history.replaceState(history.state, "", url);
}
window.addEventListener("scroll", syncSection, {passive:true});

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
