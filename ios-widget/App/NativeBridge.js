(() => {
  if (location.protocol !== "https:" || location.hostname !== "chnbcc1.github.io" || !location.pathname.startsWith("/orctkp/")) return;
  const bridge = window.webkit?.messageHandlers?.mualliMate;
  if (!bridge) return;
  let last = "", lastTime = 0, busy = false;
  function send(type, payload = null) { bridge.postMessage({type, payload}); }
  function sync() {
    if (busy) return;
    try {
      const storage = window.MualliMateStorage300;
      if (!storage?.ready || typeof settings === "undefined" ||
          typeof widgetProgramExportData !== "function" || typeof normalizeSchedule !== "function") return;
      const status = storage.inspect();
      if (status.pending || status.failed || status.dirty) return;
      const program = widgetProgramExportData(normalizeSchedule({...settings.schedule}), settings.dutySchedule);
      const key = JSON.stringify([program.lessons, program.duties, program.boarding]);
      const now = Date.now();
      if (key === last && now - lastTime < 30000) return;
      busy = true;
      send("snapshot", JSON.stringify(program));
      last = key;
      lastTime = now;
    } catch (_) { /* Invalid or incomplete records may not overwrite the last good snapshot. */ }
    finally { busy = false; }
  }
  // Only expose widget management inside the existing System Health screen.
  const modalBody = document.getElementById("modalBody");
  function installToolsButton() {
    if (!modalBody) return;
    const anchor = modalBody.querySelector('button[onclick="exportWidgetProgram()"]');
    if (!anchor || modalBody.querySelector("#mmNativeWidgetTools")) return;
    const button = document.createElement("button");
    button.id = "mmNativeWidgetTools";
    button.type = "button";
    button.className = "secondary";
    button.style.cssText = "width:100%;margin-bottom:8px";
    button.textContent = "iOS Widget Durumu / Aktarım";
    button.addEventListener("click", () => send("tools"));
    anchor.insertAdjacentElement("afterend", button);
  }
  if (modalBody) {
    new MutationObserver(installToolsButton).observe(modalBody, {childList:true,subtree:true});
    installToolsButton();
  }
  addEventListener("focus", sync);
  document.addEventListener("visibilitychange", sync);
  addEventListener("pageshow", sync);
  setInterval(sync, 1500);
  window.mualliMateNativeSync = sync;
  window.print = () => send("print");
})();