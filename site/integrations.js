const tableBody = document.querySelector("#integrations");
const search = document.querySelector("#search");
const category = document.querySelector("#category");

function renderIntegrations(rows) {
  tableBody.replaceChildren();
  for (const [, name, method, stack, connection] of rows) {
    const row = tableBody.insertRow();
    const title = document.createElement("th");
    title.scope = "row";
    title.textContent = name;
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
  if (!integrations.length || integrations.some(row => row.length !== 5)) {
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
    ["油管", "youtube"], ["谷歌", "google"]
  ]);
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[\s·()_-]/g, "");
  const searchable = integrations.map(row => row.map(normalize).join(" "));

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

  if (category) {
    for (const name of groups) {
      const count = integrations.filter(entry => entry[0] === name).length;
      category.add(new Option(name + "（" + count + "）", name));
    }
    category.addEventListener("change", filterIntegrations);
  }
  search.addEventListener("input", filterIntegrations);
  filterIntegrations();
}

window.integrationsReady = loadSkill().catch(() => {
  document.querySelector("#count").textContent = "接入表加载失败，请刷新页面。";
});
