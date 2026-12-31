"use strict";
// 仅控制页面示意图，网页不解析、不运行任何插件脚本。
const el = id => document.getElementById(id);
const colors = { "蓝色": "#0854ce", "青色": "#007b84", "橙色": "#b94d00", "紫色": "#7435d2", "粉色": "#be176a" };

function draw() {
  for (const field of document.querySelectorAll("[data-pref]")) {
    const key = field.dataset.pref;
    const result = field.closest(".demo").querySelector("output");
    if (field.type === "radio") {
      if (!field.checked) continue;
      result.textContent = field.value;
      if (key === "color") el("clock").style.color = colors[field.value] || colors["蓝色"];
    } else {
      const n = Number(field.value);
      result.textContent = n + "%";
      if (key === "threshold") el("charge").hidden = n < 22;
      if (key === "transparency") el("icons").style.opacity = 1 - n / 100;
    }
  }
}

for (const form of document.querySelectorAll(".demo")) {
  form.addEventListener("input", draw);
  form.addEventListener("submit", event => event.preventDefault());
}
el("reset").hidden = !document.querySelector(".demo");
el("reset").addEventListener("click", () => {
  for (const form of document.querySelectorAll(".demo")) form.reset();
  draw();
});
draw();

if (location.protocol === "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  const address = el("address");
  address.value = new URL("stable.json", location.href).href;
  el("online").hidden = false;
  el("offline").hidden = true;
  address.addEventListener("click", () => address.select());
  el("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address.value);
      el("feedback").textContent = "已复制，请到 jinsb 的 Sources 中粘贴。";
    } catch {
      address.focus();
      address.select();
      address.setSelectionRange(0, address.value.length);
      el("feedback").textContent = "浏览器未允许复制，请手动复制选中地址。";
    }
  });
}
