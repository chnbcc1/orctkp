(() => {
  if (location.protocol !== "https:" || location.hostname !== "chnbcc1.github.io" || !location.pathname.startsWith("/orctkp/")) return;
  const bridge = window.webkit?.messageHandlers?.mualliMate;
  if (!bridge) return;
  let last = "", lastTime = 0, busy = false;
  function send(type, payload = null) { bridge.postMessage({type, payload}); }
  let previousSurface = 'page';
  function updateSurface() {
    const value = document.querySelector('#camera363[open]') ? 'camera' :
      document.querySelector('#modal.open, #projects363[open]') ? 'modal' :
      document.querySelector('#mmMobileDrawer.open') ? 'drawer' : 'page';
    if (value !== previousSurface) { send('surface', value); previousSurface = value; }
  }
  if (document.documentElement && document.body) {
  document.documentElement.classList.add('mm-native363');
  new MutationObserver(updateSurface).observe(document.body, {
    attributes: true, attributeFilter: ['class','open'], childList: true, subtree: true
  });
  updateSurface();
  }
  // This interface is also used by cached 7.8.363 pages. The optical engine is unchanged.
  let optical = null;
  function validOptical(token) {
    return !!optical && optical.token === token &&
      window._omrNav362 === optical.nav && optical.run === optical.nav.run &&
      typeof window.omrNavActive362 === 'function' && window.omrNavActive362();
  }
  window.mualliMateNativeOpticalCapture = function () {
    if (optical && validOptical(optical.token)) return;
    const nav = window._omrNav362;
    if (!nav || !window.omrNavActive362?.()) return;
    const token = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    optical = {token, nav, run: nav.run, files: new Map()};
    send('opticalCapture', token);
  };
  window.mmNativeOpticalStage364 = function (token, name, encoded) {
    if (!validOptical(token) || typeof name !== 'string' || typeof encoded !== 'string' || !encoded) return false;
    try {
      const raw = atob(encoded), data = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) data[i] = raw.charCodeAt(i);
      optical.files.set(name, new File([data], name, {type:'image/jpeg',lastModified:Date.now()}));
      return true;
    } catch (_) { return false; }
  };
  window.mmNativeOpticalCommit364 = function (token, names) {
    if (!validOptical(token) || !Array.isArray(names) || !names.length ||
        new Set(names).size !== names.length || names.some(name => !optical.files.has(name)) ||
        typeof window.omrAddSelectedFiles795 !== 'function' ||
        typeof window.processOpticalFiles795 !== 'function') return false;
    const selected = names.map(name => optical.files.get(name));
    const nav = optical.nav, run = optical.run;
    window.omrAddSelectedFiles795({target:{files:selected}}, 'native-camera');
    optical = null;
    // Defer recognition until the native camera has closed. No photo is uploaded.
    setTimeout(() => {
      if (window._omrNav362 === nav && nav.run === run && window.omrNavActive362())
        window.processOpticalFiles795(window._omrPendingFiles795, nav.kind, nav.id);
    }, 350);
    return true;
  };
  window.mmNativeOpticalCancel364 = function (token) {
    if (optical?.token === token) optical = null;
  };
  document.addEventListener('click', event => {
    if (event.target?.closest?.('#shoot363')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.mualliMateNativeOpticalCapture();
    }
  }, true);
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
  // Native iPhone portrait home: never crop the quick actions when the natural content
  // exceeds the WKWebView viewport. Scope to home, not modal/class/lock/landscape screens.
  const layoutStyle = document.createElement("style");
  layoutStyle.id = "mmNativeHomeScroll140";
  layoutStyle.textContent = `
  @media (max-width:700px) and (orientation:portrait) {
    html:has(body.mm-home-viewport:not(.modal-page-locked):not(.mm-class-open):not(.mm-all-classes-open):not(.mm-optic-diag-active198)) {
      height:auto!important; max-height:none!important; overflow-y:auto!important;
    }
    body.mm-home-viewport:not(.modal-page-locked):not(.mm-class-open):not(.mm-all-classes-open):not(.mm-optic-diag-active198) {
      height:auto!important; min-height:100dvh!important; max-height:none!important;
      overflow-y:auto!important; position:relative!important; touch-action:pan-y!important;
    }
    body.mm-home-viewport:not(.modal-page-locked):not(.mm-class-open):not(.mm-all-classes-open) .layout,
    body.mm-home-viewport:not(.modal-page-locked):not(.mm-class-open):not(.mm-all-classes-open) main {
      height:auto!important; max-height:none!important; overflow:visible!important;
    }
    body.mm-home-viewport:not(.mm-class-open):not(.mm-all-classes-open) main {
      padding-bottom:max(24px,env(safe-area-inset-bottom))!important;
    }
    body.mm-home-viewport #mobileHomeDashboard {
      height:auto!important; max-height:none!important; grid-template-rows:none!important;
      overflow:visible!important; align-content:start!important; padding-bottom:12px!important;
    }
    body.mm-home-viewport #mobileHomeDashboard>.mm-home-card {
      height:auto!important; max-height:none!important; flex:0 0 auto!important;
    }
  }`;
  document.head.appendChild(layoutStyle);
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
    button.textContent = "iOS Widget / Apple Watch Ayarları";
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