"use strict";
// 仅处理订阅地址显示和复制，网页不解析、不运行任何插件脚本。
const el = id => document.getElementById(id);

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
