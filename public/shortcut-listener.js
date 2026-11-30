(function () {
  if (window.__raveneyeShortcutListenerInstalled) {
    return;
  }
  window.__raveneyeShortcutListenerInstalled = true;

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.repeat) {
        return;
      }

      const key = (event.key || "").toLowerCase();
      const isCtrlShiftX = event.ctrlKey && event.shiftKey && key === "x";
      const isMetaShiftE = event.metaKey && event.shiftKey && key === "e";
      const isCtrlShiftE = event.ctrlKey && event.shiftKey && key === "e";
      const isAltShiftE = event.altKey && event.shiftKey && key === "e";
      if (!isCtrlShiftX && !isMetaShiftE && !isCtrlShiftE && !isAltShiftE) {
        return;
      }

      const target = event.target;
      const tag = target?.tagName?.toLowerCase?.() || "";
      if (target?.isContentEditable || tag === "input" || tag === "textarea" || tag === "select") {
        return;
      }

      chrome.runtime.sendMessage({ action: "ACTIVATE_FROM_SHORTCUT" }, (response) => {
        if (chrome.runtime.lastError || !response || !response.success) {
          document.dispatchEvent(new CustomEvent("raveneye-activate-capture"));
        }
      });
      event.preventDefault();
    },
    true
  );
})();
