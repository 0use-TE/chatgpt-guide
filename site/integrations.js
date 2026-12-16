const tableBody = document.querySelector("#integrations");
const search = document.querySelector("#search");
const category = document.querySelector("#category");

const detail = document.querySelector("#software-detail");

function showSoftware([group, name, method, stack, connection, platform, level, source, check]) {
  document.querySelector("#detail-group").textContent = group;
  document.querySelector("#detail-name").textContent = name;
  document.querySelector("#detail-doc").href = source;
  const fields = document.querySelector("#detail-fields");
  fields.replaceChildren();
  for (const [label, value] of [
    ["接入方式", method], ["技术栈", stack], ["适用环境", platform],
    ["配置难度", level + "（预估）"], ["怎么连接", connection],
    ["核验情况", "资料链接" + check + "，软件连接未实测"]
  ]) {
    const key = document.createElement("dt");
    key.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    fields.append(key, description);
  }
  document.querySelector("#detail-prompt").textContent =
    "我想让 AI 操作 " + name + "。请先确认我的任务、系统和软件版本。参考 " + method +
    "（" + stack + "），核对官方资料 " + source + " 。\n\n" + connection +
    " 请先说明这种方式能否直接控制当前窗口，再给出只读测试和成功标志。需要改动文件前先说明范围。";
  detail.querySelector("[role=status]").textContent = "";
  detail.showModal();
}

detail.addEventListener("click", event => {
  if (event.target !== detail) return;
  const box = detail.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) detail.close();
});

function setupCategories(counts, onChange) {
  const list = document.querySelector("#categories");
  const picker = category.parentElement;
  const label = category.querySelector("span");
  let selected;
  function close() {
    list.hidden = true;
    category.setAttribute("aria-expanded", "false");
  }
  function focusOption(option) {
    option.focus({preventScroll: true});
    const top = option.offsetTop;
    if (top < list.scrollTop) list.scrollTop = top;
    if (top + option.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = top + option.offsetHeight - list.clientHeight;
    }
  }
  function open() {
    const space = window.innerHeight - category.getBoundingClientRect().bottom - 20;
    list.style.setProperty("--available", Math.max(100, space) + "px");
    list.hidden = false;
    category.setAttribute("aria-expanded", "true");
    focusOption(selected);
  }
  for (const [value, count] of counts) {
    const option = document.createElement("div");
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(!value));
    option.tabIndex = -1;
    const title = value || "全部分类";
    option.textContent = title;
    const badge = document.createElement("small");
    badge.textContent = count;
    option.append(badge);
    if (!value) selected = option;
    option.addEventListener("click", () => {
      selected.setAttribute("aria-selected", "false");
      option.setAttribute("aria-selected", "true");
      selected = option;
      category.value = value;
      label.textContent = title;
      close();
      category.focus({preventScroll: true});
      onChange();
    });
    list.append(option);
  }
  category.disabled = false;
  category.addEventListener("click", () => list.hidden ? open() : close());
  picker.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      close();
      category.focus({preventScroll: true});
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (list.hidden) return open();
      const next = event.key === "ArrowDown" ? event.target.nextElementSibling : event.target.previousElementSibling;
      if (next) focusOption(next);
    } else if (list.contains(event.target)) {
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        focusOption(event.key === "Home" ? list.firstElementChild : list.lastElementChild);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.target.click();
      }
    }
  });
  document.addEventListener("pointerdown", event => {
    if (!picker.contains(event.target)) close();
  });
  document.addEventListener("focusin", event => {
    if (!picker.contains(event.target)) close();
  });
}

function renderIntegrations(rows) {
  tableBody.replaceChildren();
  for (const entry of rows) {
    const [, name, method, stack, connection] = entry;
    const row = tableBody.insertRow();
    const title = document.createElement("th");
    title.scope = "row";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "software-name";
    button.setAttribute("aria-haspopup", "dialog");
    button.textContent = name;
    button.addEventListener("click", () => showSoftware(entry));
    title.append(button);
    row.append(title);
    row.insertCell().textContent = method;
    row.insertCell().textContent = stack;
    if (category) row.insertCell().textContent = connection;
  }
}

const copySkill = document.querySelector("#copy-skill");
const skillStatus = document.querySelector("#skill-status");

async function loadSkill() {
  const response = await fetch("skills/software-integration/SKILL.md", {cache: "no-cache"});
  if (!response.ok) throw new Error("Skill unavailable");
  const skill = await response.text();
  const integrations = skill.split(/\r?\n/)
    .filter(line => line.startsWith("|"))
    .slice(2)
    .map(line => line.slice(1, -1).split("|").map(cell => cell.trim()));
  if (!integrations.length || integrations.some(row => row.length !== 9 || !row[7].startsWith("https://"))) {
    throw new Error("Invalid integration table");
  }

  // Group the full directory by discipline, keeping the tutorial's original five examples.
  const groups = [...new Set(integrations.map(entry => entry[0]))];
  if (category) {
    integrations.sort((a, b) => groups.indexOf(a[0]) - groups.indexOf(b[0]));
  }
  if (copySkill) enableCopy();

  function enableCopy() {
    copySkill.disabled = false;
    copySkill.addEventListener("click", async () => {
      const text = [
        "请联网读取软件接入 Skill 里的最新推荐表：",
        "https://0use.net/chatgpt-guide/skills/software-integration/SKILL.md",
        "根据我使用的软件、版本和任务，推荐优先接入方式、技术栈及只读验证步骤。优先考虑官方 CLI 或 API。若我还没说目标，先问我要控制什么软件、完成什么操作。若链接打不开，请让我上传 SKILL.md。"
      ].join("\n");
      try {
        await navigator.clipboard.writeText(text);
        skillStatus.textContent = "已复制，粘贴给能联网的 AI 即可。";
      } catch {
        const fallback = document.querySelector("#skill-text");
        fallback.hidden = false;
        fallback.value = text;
        fallback.select();
        skillStatus.textContent = "已选中，请手动复制。";
      }
    });
  }

  const aliases = new Map([
    ["博图", "博途"], ["西门子plc", "博途"], ["嘉立创eda", "嘉立创"],
    ["sw", "solidworks"], ["ad", "altiumdesigner"], ["ug", "siemensnx"],
    ["proe", "creo"], ["ps", "photoshop"], ["pr", "premierepro"],
    ["ae", "aftereffects"], ["c4d", "cinema4d"], ["lr", "lightroom"],
    ["ppt", "powerpoint"], ["企微", "企业微信"],
    ["油管", "youtube"], ["谷歌", "google"], ["达芬奇", "davinciresolve"],
    ["医疗", "医"], ["经济学", "经济"]
  ]);
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[\s·()_-]/g, "");
  const searchable = integrations.map(row => row.slice(0, 7).map(normalize).join(" "));

  function filterIntegrations() {
    const input = normalize(search.value);
    const term = aliases.get(input) || input;
    const preview = !category && !term;
    const rows = preview ? integrations.slice(0, 5) : integrations.filter((entry, index) =>
      (!category?.value || entry[0] === category.value) &&
      searchable[index].includes(term)
    );
    renderIntegrations(rows);
    document.querySelector("#count").textContent = preview ? rows.length + " / " + integrations.length + " 项" : rows.length + " 项";
    document.querySelector("#empty").hidden = rows.length > 0;
  }

  function refreshResults() {
    const bar = search.closest(".filters");
    const pinned = category && bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(bar).top) + 1;
    filterIntegrations();
    if (pinned) {
      const offset = parseFloat(getComputedStyle(bar).top);
      window.scrollBy(0, tableBody.closest(".integration-list").getBoundingClientRect().top - offset - bar.offsetHeight - 16);
    }
  }

  if (category) {
    const counts = new Map([["", integrations.length]]);
    for (const [group] of integrations) counts.set(group, (counts.get(group) || 0) + 1);
    setupCategories(counts, refreshResults);
  }
  search.addEventListener("input", refreshResults);
  filterIntegrations();
}

window.integrationsReady = loadSkill().catch(() => {
  document.querySelector("#count").textContent = "接入表加载失败，请刷新页面。";
});
