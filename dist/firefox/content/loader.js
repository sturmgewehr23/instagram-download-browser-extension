// src/content/loader.ts
(async () => {
  await import(chrome.runtime.getURL("content/index.js"));
})();
