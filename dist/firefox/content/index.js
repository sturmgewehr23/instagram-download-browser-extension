import {
  checkType,
  downloadResource,
  fetchHtml,
  getHighestResolutionImageUrl,
  getHighestResolutionVideoUrl,
  getMediaName,
  getUrlFromInfoApi,
  initStorageCache,
  openInNewTab,
  require_dayjs_min,
  storageCache
} from "../chunk-X5I3P7UO.js";
import {
  CLASS_CUSTOM_BUTTON,
  VIDEO_SVG_PATH,
  audioIsMutedSVGPath,
  audioIsPlayingSVGPath,
  likeIconSelector,
  shareIconSelector,
  tagIconSelector,
  unmutedSVGPath
} from "../chunk-AMDGH5JO.js";
import {
  __toESM
} from "../chunk-TRTQSARU.js";

// src/content/button.ts
var svgDownloadBtn = `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" height="20" width="20"
viewBox="0 0 477.867 477.867" fill="currentColor" xml:space="preserve">
<g>
	 <path d="M443.733,307.2c-9.426,0-17.067,7.641-17.067,17.067v102.4c0,9.426-7.641,17.067-17.067,17.067H68.267
			 c-9.426,0-17.067-7.641-17.067-17.067v-102.4c0-9.426-7.641-17.067-17.067-17.067s-17.067,7.641-17.067,17.067v102.4
			 c0,28.277,22.923,51.2,51.2,51.2H409.6c28.277,0,51.2-22.923,51.2-51.2v-102.4C460.8,314.841,453.159,307.2,443.733,307.2z"/>
</g>
<g>
	 <path d="M335.947,295.134c-6.614-6.387-17.099-6.387-23.712,0L256,351.334V17.067C256,7.641,248.359,0,238.933,0
			 s-17.067,7.641-17.067,17.067v334.268l-56.201-56.201c-6.78-6.548-17.584-6.36-24.132,0.419c-6.388,6.614-6.388,17.099,0,23.713
			 l85.333,85.333c6.657,6.673,17.463,6.687,24.136,0.031c0.01-0.01,0.02-0.02,0.031-0.031l85.333-85.333
			 C342.915,312.486,342.727,301.682,335.947,295.134z"/>
</g>
</svg>`;
var svgNewtabBtn = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="140 -820 680 680" width="20" height="20" fill="currentColor">
	<path d="M212.31-140Q182-140 161-161q-21-21-21-51.31v-535.38Q140-778 161-799q21-21 51.31-21h222.3q12.77 0 21.39 8.62 8.61 8.61 8.61 21.38T456-768.62q-8.62 8.62-21.39 8.62h-222.3q-4.62 0-8.46 3.85-3.85 3.84-3.85 8.46v535.38q0 4.62 3.85 8.46 3.84 3.85 8.46 3.85h535.38q4.62 0 8.46-3.85 3.85-3.84 3.85-8.46v-222.3q0-12.77 8.62-21.39 8.61-8.61 21.38-8.61t21.38 8.61q8.62 8.62 8.62 21.39v222.3Q820-182 799-161q-21 21-51.31 21H212.31ZM760-717.85 409.85-367.69q-8.31 8.3-20.89 8.5-12.57.19-21.27-8.5-8.69-8.7-8.69-21.08 0-12.38 8.69-21.08L717.85-760H590q-12.77 0-21.38-8.62Q560-777.23 560-790t8.62-21.38Q577.23-820 590-820h193.84q15.47 0 25.81 10.35Q820-799.31 820-783.84V-590q0 12.77-8.62 21.38Q802.77-560 790-560t-21.38-8.62Q760-577.23 760-590v-127.85Z" />
</svg>`;
var svgZipBtn = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" id="File-Zip-Light--Streamline-Phosphor" height="20" width="20">
  <desc>
    File Zip Light Streamline Icon: https://streamlinehq.com
  </desc>
  <path d="M19.00595625 15.252768750000001h-2.001703125c-0.41456249999999994 0 -0.7506375000000001 0.33606562500000003 -0.7506375000000001 0.7506375000000001v7.00595625c0 0.5778375 0.6255375 0.938990625 1.12595625 0.650071875 0.23224687500000002 -0.134090625 0.37531875000000003 -0.3819 0.37531875000000003 -0.650071875v-1.2510656249999998h1.2510656249999998c2.5039781249999997 -0.00135 4.0675125 -2.712834375 2.81435625 -4.8806625 -0.58096875 -1.00501875 -1.65350625 -1.6242468749999999 -2.81435625 -1.624865625Zm0 5.004253125h-1.2510656249999998v-3.502978125h1.2510656249999998c1.34829375 0.00005625 2.19099375 1.45966875 1.5168000000000001 2.627296875 -0.312871875 0.5418562499999999 -0.8911125 0.8756531249999999 -1.5168000000000001 0.87568125Zm-6.25531875 -4.253615625v7.00595625c0 0.5778375 -0.625528125 0.938990625 -1.12595625 0.650071875 -0.23224687500000002 -0.134090625 -0.37531875000000003 -0.3819 -0.37531875000000003 -0.650071875V16.00340625c0 -0.5778468750000001 0.625528125 -0.9390000000000001 1.12595625 -0.650071875 0.23224687500000002 0.13408124999999999 0.37531875000000003 0.38189062500000004 0.37531875000000003 0.650071875Zm-5.004253125 7.00595625c0 0.41455312499999997 -0.336084375 0.7506187500000001 -0.7506375000000001 0.7506375000000001h-4.00340625c-0.5778375 0.00133125 -0.9404343749999999 -0.6233625 -0.65266875 -1.12445625 0.000290625 -0.000496875 0.000571875 -0.001003125 0.0008625 -0.0015l3.3616124999999997 -5.88H2.9923406249999998c-0.5778375 0 -0.938990625 -0.6255375 -0.650071875 -1.12595625 0.134090625 -0.23224687500000002 0.3819 -0.37531875000000003 0.650071875 -0.37531875000000003h4.00340625c0.5778375 -0.001340625 0.9404343749999999 0.6233625 0.65266875 1.1244468749999998 -0.000290625 0.00050625 -0.000571875 0.001003125 -0.0008625 0.0015093749999999999l-3.3616124999999997 5.88h2.7098062499999997c0.41455312499999997 0.00001875 0.7506375000000001 0.336084375 0.7506375000000001 0.7506375000000001ZM22.5389625 7.466146875000001 15.53300625 0.46019062499999996c-0.14064375 -0.1408125 -0.33144375000000004 -0.2200125 -0.53045625 -0.220190625H2.9923406249999998c-0.9673218749999999 0 -1.751484375 0.784171875 -1.751484375 1.75149375v9.00765c0 0.5778468750000001 0.625528125 0.9390000000000001 1.12595625 0.650071875 0.23224687500000002 -0.13408124999999999 0.37531875000000003 -0.38189062500000004 0.37531875000000003 -0.650071875V1.99149375c0 -0.138196875 0.112021875 -0.25021875 0.25020937499999996 -0.25021875h11.259571874999999V7.99659375c0 0.41457187500000003 0.336075 0.7506375000000001 0.7506375000000001 0.7506375000000001h6.25531875v2.2519125c0 0.5778468750000001 0.6255375 0.9390000000000001 1.125965625 0.650071875 0.23224687500000002 -0.13408124999999999 0.37531875000000003 -0.38189062500000004 0.37531875000000003 -0.650071875V7.99659375c-0.000178125 -0.19901249999999998 -0.079378125 -0.3898125 -0.220190625 -0.530446875Zm-6.785775000000001 -0.220190625V2.802178125l4.443778125 4.443778125Z" stroke-width="0.0938"></path>
</svg>`;
function createCustomBtn(svg, iconColor, className) {
  const newBtn = document.createElement("a");
  newBtn.innerHTML = svg;
  newBtn.className = CLASS_CUSTOM_BUTTON + " " + className;
  newBtn.setAttribute("style", `cursor: pointer;padding:8px;z-index: 0;display:inline-flex;color:${iconColor}`);
  newBtn.onmouseenter = () => {
    newBtn.style.setProperty("filter", "drop-shadow(0px 0px 10px deepskyblue)");
  };
  newBtn.onmouseleave = () => {
    newBtn.style.removeProperty("filter");
  };
  switch (className) {
    case "newtab-btn":
      newBtn.setAttribute("title", "Open In New Tab");
      newBtn.setAttribute("target", "_blank");
      newBtn.setAttribute("rel", "noopener,noreferrer");
      break;
    case "download-btn":
      newBtn.setAttribute("title", "Download");
      break;
    case "zip-btn":
      newBtn.setAttribute("title", "Download ZIP");
      break;
  }
  return newBtn;
}
function addCustomBtn(node, iconColor, position = "after") {
  const { setting_show_open_in_new_tab_icon, setting_show_zip_download_icon } = storageCache.settings;
  const downloadBtn = createCustomBtn(svgDownloadBtn, iconColor, "download-btn");
  let newtabBtn, zipBtn;
  if (!(checkType() !== "pc" && window.location.pathname.startsWith("/stories/"))) {
    if (setting_show_open_in_new_tab_icon) {
      newtabBtn = createCustomBtn(svgNewtabBtn, iconColor, "newtab-btn");
    }
  }
  if (checkType() === "pc" && setting_show_zip_download_icon && window.location.host === "www.instagram.com" && !window.location.pathname.startsWith("/reel") && !window.location.pathname.startsWith("/stories/")) {
    zipBtn = createCustomBtn(svgZipBtn, iconColor, "zip-btn");
  }
  if (position === "before") {
    if (newtabBtn) {
      node.insertBefore(newtabBtn, node.firstChild);
    }
    node.insertBefore(downloadBtn, node.firstChild);
    if (zipBtn) {
      node.insertBefore(zipBtn, node.firstChild);
    }
  } else {
    if (newtabBtn) {
      node.appendChild(newtabBtn);
    }
    node.appendChild(downloadBtn);
    if (zipBtn) {
      node.appendChild(zipBtn);
    }
  }
}
function addVideoDownloadCoverBtn(node) {
  const newBtn = document.createElement("a");
  newBtn.innerHTML = svgDownloadBtn;
  newBtn.className = CLASS_CUSTOM_BUTTON;
  newBtn.setAttribute("style", "cursor: pointer;position:absolute;left:4px;top:4px;color:white");
  newBtn.setAttribute("title", "Download Video Cover");
  newBtn.dataset.videoCoverDownload = "true";
  newBtn.onmouseenter = () => {
    newBtn.style.setProperty("scale", "1.1");
  };
  newBtn.onmouseleave = () => {
    newBtn.style.removeProperty("scale");
  };
  node.appendChild(newBtn);
}
function handleVideoCoverDownloadBtn(node) {
  if (window.location.pathname.split("/")[2] === "reels") {
    const bgEl = node.querySelector('[style*="background-image"]');
    if (bgEl) {
      const url = window.getComputedStyle(bgEl).getPropertyValue("background-image").match(/url\((.*)\)/)?.[1];
      if (url) {
        downloadResource({
          url: JSON.parse(url)
        });
      }
    }
  } else {
    const imgSrc = node.querySelector("img")?.getAttribute("src");
    if (imgSrc) {
      downloadResource({
        url: imgSrc
      });
    }
  }
}

// src/content/post.ts
var import_dayjs2 = __toESM(require_dayjs_min(), 1);

// src/content/utils/dom.ts
function getParentArticleNode(node) {
  if (node === null) return null;
  if (node.tagName === "ARTICLE") {
    return node;
  }
  return getParentArticleNode(node.parentElement);
}
function getParentSectionNode(node) {
  if (node === null) return null;
  if (node.tagName === "SECTION") {
    return node;
  }
  return getParentSectionNode(node.parentElement);
}
function getCurrentStepFromDotsList(dotslists) {
  const nodes = Array.from(dotslists);
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i]["ariaCurrent"] === "step") {
      return i;
    }
  }
  const counts = nodes.map((node) => node.classList.length);
  const baseCount = Math.min(...counts);
  return nodes.findIndex((node) => node.classList.length === baseCount + 1);
}

// src/content/utils/video.ts
var volumeChangeGuard = /* @__PURE__ */ new WeakMap();
var CONTROL_ZONE_HEIGHT = 72;
var CONTROL_STRIP_REM = 4;
var INTERACTIVE_SELECTOR = 'button, a, [role="button"], [role="slider"], [role="menuitem"], [role="checkbox"]';
var disabledOverlaysMap = /* @__PURE__ */ new WeakMap();
var bottomInsetMap = /* @__PURE__ */ new WeakMap();
var mutedIntentMap = /* @__PURE__ */ new WeakMap();
var bodyTapWatcherInstalled = false;
var muteLockInstalled = false;
var tapToggleBlockerInstalled = false;
var lastPlayerTapTime = 0;
var hideStripTimer = 0;
var stripStyled = /* @__PURE__ */ new WeakMap();
var playerContext = /* @__PURE__ */ new WeakMap();
var CONTROLS_VISIBLE_WINDOW = 3e3;
var lastControlTapTime = 0;
var CONTROL_TAP_WINDOW = 1500;
var TAP_SLOP = 10;
var TAP_MAX_DURATION = 500;
var clickGuardInstalled = false;
function makeVideoHoverable(videoTarget) {
  if (checkType() !== "pc") return;
  const rect = videoTarget.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const cx = rect.x + rect.width / 2;
  const cy = rect.y + rect.height / 2;
  const overlays = [];
  let guard = 0;
  while (guard < 12) {
    const top = document.elementFromPoint(cx, cy);
    if (!top || top === videoTarget || top.contains(videoTarget)) break;
    const topRect = top.getBoundingClientRect();
    if (!(topRect.width >= videoTarget.clientWidth * 0.8 && topRect.height >= videoTarget.clientHeight * 0.8)) break;
    top.style.pointerEvents = "none";
    overlays.push(top);
    guard++;
  }
  if (overlays.length > 0) {
    disabledOverlaysMap.set(videoTarget, overlays);
  }
  for (const overlay of overlays) {
    for (const el of overlay.querySelectorAll('button, a, [role="slider"], [role="button"], [role="menuitem"], [role="checkbox"]')) {
      const elRect = el.getBoundingClientRect();
      if (elRect.width > 0 && elRect.height > 0 && elRect.width <= 120 && elRect.height <= 120) {
        el.style.pointerEvents = "auto";
      }
    }
  }
  installClickGuard();
}
function installClickGuard() {
  if (clickGuardInstalled) return;
  clickGuardInstalled = true;
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const videoTarget = event.target.closest("video");
    if (!(videoTarget instanceof HTMLVideoElement)) return;
    if (videoTarget.dataset.enableExploreNav === "true") return;
    const overlays = disabledOverlaysMap.get(videoTarget);
    if (!overlays?.length) return;
    const rect = videoTarget.getBoundingClientRect();
    const controlBarBottom = rect.bottom - (bottomInsetMap.get(videoTarget) ?? 0);
    if (event.clientY <= controlBarBottom && controlBarBottom - event.clientY <= CONTROL_ZONE_HEIGHT) {
      event.stopPropagation();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const overlay = overlays.find((item) => item.isConnected);
    if (!overlay) return;
    overlay.dispatchEvent(new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: event.clientX,
      clientY: event.clientY,
      button: event.button
    }));
  }, true);
}
function measureBottomInset(videoTarget) {
  const rect = videoTarget.getBoundingClientRect();
  if (rect.width === 0) return 0;
  if (rect.height >= window.innerHeight - 8) {
    return Math.min(measurePinnedBottomBar(videoTarget), Math.round(rect.height / 3));
  }
  if (rect.bottom <= 0 || rect.top >= window.innerHeight) return 0;
  if (rect.bottom > window.innerHeight + 200) return 0;
  let usableBottom = Math.min(rect.bottom, window.innerHeight);
  let ancestor = videoTarget.parentElement;
  for (let depth = 0; ancestor && depth < 16; depth++) {
    const style = getComputedStyle(ancestor);
    if (style.overflowY !== "visible" || style.clipPath !== "none") {
      usableBottom = Math.min(usableBottom, ancestor.getBoundingClientRect().bottom);
    }
    ancestor = ancestor.parentElement;
  }
  let node = document.elementFromPoint(rect.x + rect.width / 2, window.innerHeight - 2);
  for (let depth = 0; node instanceof HTMLElement && depth < 16; depth++) {
    const style = getComputedStyle(node);
    const bar = node.getBoundingClientRect();
    const isOpaque = style.backgroundColor !== "transparent" && !style.backgroundColor.endsWith(", 0)");
    const isPinned = (style.position === "fixed" || style.position === "sticky") && bar.bottom >= window.innerHeight - 4;
    const spansWidth = bar.width >= window.innerWidth * 0.7;
    const isBarSized = bar.height >= 8 && bar.height <= 200 && !node.contains(videoTarget);
    if (isPinned && isOpaque && spansWidth && isBarSized && bar.top < rect.bottom) {
      usableBottom = Math.min(usableBottom, bar.top);
      break;
    }
    node = node.parentElement;
  }
  return Math.max(0, Math.min(Math.round(rect.bottom - usableBottom), Math.round(rect.height / 3)));
}
function applyBottomInset(videoTarget, inset) {
  if (inset > 0) {
    if (videoTarget.dataset.customBottomInset === String(inset)) return;
    videoTarget.style.boxSizing = "border-box";
    videoTarget.style.paddingBottom = `${inset}px`;
    videoTarget.dataset.customBottomInset = String(inset);
  } else if (videoTarget.dataset.customBottomInset) {
    videoTarget.style.paddingBottom = "";
    videoTarget.style.boxSizing = "";
    delete videoTarget.dataset.customBottomInset;
  }
}
function keepSoundThroughTaps(videoTarget) {
  watchBodyTaps();
  installMuteLock();
  videoTarget.dataset.customMuteLock = "on";
  if (videoTarget.dataset.customMuteKeeper === "true") return;
  videoTarget.dataset.customMuteKeeper = "true";
  mutedIntentMap.set(videoTarget, videoTarget.muted);
  videoTarget.addEventListener("volumechange", () => {
    if (performance.now() - lastControlTapTime < CONTROL_TAP_WINDOW) {
      mutedIntentMap.set(videoTarget, videoTarget.muted);
      return;
    }
    const intent = mutedIntentMap.get(videoTarget);
    if (intent !== void 0 && videoTarget.muted !== intent) {
      videoTarget.muted = intent;
    }
  });
}
function measurePinnedBottomBar(videoTarget) {
  let node = document.elementFromPoint(window.innerWidth / 2, window.innerHeight - 2);
  for (let depth = 0; node instanceof HTMLElement && depth < 16; depth++) {
    const style = getComputedStyle(node);
    const bar = node.getBoundingClientRect();
    const isOpaque = style.backgroundColor !== "transparent" && !style.backgroundColor.endsWith(", 0)");
    const isPinned = (style.position === "fixed" || style.position === "sticky") && bar.bottom >= window.innerHeight - 4;
    const spansWidth = bar.width >= window.innerWidth * 0.7;
    const isBarSized = bar.height >= 8 && bar.height <= 200 && !node.contains(videoTarget);
    if (isPinned && isOpaque && spansWidth && isBarSized) return Math.round(bar.height);
    node = node.parentElement;
  }
  return 0;
}
function controlsWanted() {
  return performance.now() - lastPlayerTapTime < CONTROLS_VISIBLE_WINDOW;
}
function rememberStripStyled(videoTarget, node) {
  const nodes = stripStyled.get(videoTarget) ?? [];
  if (!nodes.includes(node)) nodes.push(node);
  stripStyled.set(videoTarget, nodes);
}
function clearStripStyling(videoTarget, videoPlayerMaskDiv) {
  for (const node of stripStyled.get(videoTarget) ?? []) {
    node.style.clipPath = "";
    node.style.maskImage = "";
    node.style.webkitMaskImage = "";
    delete node.dataset.customGradientFaded;
  }
  stripStyled.delete(videoTarget);
  videoPlayerMaskDiv.style.clipPath = "";
  delete videoPlayerMaskDiv.dataset.customGradientFaded;
}
function hideSoundTapBadge(videoTarget) {
  if (videoTarget.dataset.customSoundBadgeHidden === "true") return;
  const rect = videoTarget.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const centreX = rect.x + rect.width / 2;
  const centreY = rect.y + rect.height / 2;
  for (const icon of document.querySelectorAll("svg")) {
    const isAudioIcon = icon.querySelector(audioIsMutedSVGPath) || icon.querySelector(audioIsPlayingSVGPath) || icon.querySelector(unmutedSVGPath);
    if (!isAudioIcon) continue;
    const holder = icon.closest("div, span");
    if (!holder) continue;
    const box = holder.getBoundingClientRect();
    if (box.width > 160 || box.height > 160) continue;
    if (Math.abs(box.x + box.width / 2 - centreX) > 80) continue;
    if (Math.abs(box.y + box.height / 2 - centreY) > 120) continue;
    holder.style.setProperty("display", "none", "important");
    videoTarget.dataset.customSoundBadgeHidden = "true";
    return;
  }
}
function flashNativeControls(videoTarget) {
  const wasMuted = videoTarget.muted;
  volumeChangeGuard.set(videoTarget, true);
  videoTarget.dataset.customMuteAllow = "on";
  videoTarget.muted = !wasMuted;
  videoTarget.muted = wasMuted;
  delete videoTarget.dataset.customMuteAllow;
  window.setTimeout(() => volumeChangeGuard.set(videoTarget, false), 150);
}
function installMuteLock() {
  if (muteLockInstalled) return;
  muteLockInstalled = true;
  const script = document.createElement("script");
  script.src = chrome.runtime.getURL("mute-lock.js");
  script.onload = () => script.remove();
  (document.head || document.documentElement).appendChild(script);
}
function allowSoundChange() {
  lastControlTapTime = performance.now();
  for (const video of document.querySelectorAll("video")) {
    if (video.dataset.customMuteLock !== "on") continue;
    video.dataset.customMuteAllow = "on";
    window.setTimeout(() => delete video.dataset.customMuteAllow, CONTROL_TAP_WINDOW);
  }
}
function keepPlaybackThroughTaps(videoTarget) {
  videoTarget.dataset.customTapKeepsPlaying = "true";
  if (tapToggleBlockerInstalled) return;
  tapToggleBlockerInstalled = true;
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest(INTERACTIVE_SELECTOR)) return;
    for (const video of document.querySelectorAll("video")) {
      if (video.dataset.customTapKeepsPlaying !== "true") continue;
      const rect = video.getBoundingClientRect();
      if (rect.width === 0 || event.clientX < rect.left || event.clientX > rect.right) continue;
      if (event.clientY < rect.top || event.clientY > rect.bottom) continue;
      const controlBarBottom = rect.bottom - (bottomInsetMap.get(video) ?? 0);
      if (event.clientY <= controlBarBottom && controlBarBottom - event.clientY <= CONTROL_ZONE_HEIGHT) return;
      event.preventDefault();
      event.stopPropagation();
      return;
    }
  }, true);
}
function watchBodyTaps() {
  if (bodyTapWatcherInstalled) return;
  bodyTapWatcherInstalled = true;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let gestureNoted = false;
  const noteStart = (clientX, clientY) => {
    startX = clientX;
    startY = clientY;
    startTime = performance.now();
    gestureNoted = false;
  };
  const isTap = (clientX, clientY) => !gestureNoted && performance.now() - startTime <= TAP_MAX_DURATION && Math.abs(clientX - startX) <= TAP_SLOP && Math.abs(clientY - startY) <= TAP_SLOP;
  const noteTap = (clientX, clientY) => {
    gestureNoted = true;
    const hit = document.elementFromPoint(clientX, clientY);
    if (hit?.closest(INTERACTIVE_SELECTOR)) {
      allowSoundChange();
      return;
    }
    for (const video of document.querySelectorAll("video")) {
      if (video.dataset.customMuteKeeper !== "true") continue;
      const rect = video.getBoundingClientRect();
      if (rect.width === 0 || clientX < rect.left || clientX > rect.right) continue;
      if (clientY < rect.top || clientY > rect.bottom) continue;
      const controlBarBottom = rect.bottom - (bottomInsetMap.get(video) ?? 0);
      if (clientY <= controlBarBottom && controlBarBottom - clientY <= CONTROL_ZONE_HEIGHT) {
        allowSoundChange();
      } else {
        lastPlayerTapTime = performance.now();
        const context = playerContext.get(video);
        if (context) {
          handleVideoMaskClip(context.mask, video, { bottomDiv: context.bottomDiv });
          window.clearTimeout(hideStripTimer);
          hideStripTimer = window.setTimeout(() => {
            if (!controlsWanted()) clearStripStyling(video, context.mask);
          }, CONTROLS_VISIBLE_WINDOW + 50);
        }
        flashNativeControls(video);
      }
      return;
    }
  };
  document.addEventListener("pointerdown", (event) => noteStart(event.clientX, event.clientY), true);
  document.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    if (touch) noteStart(touch.clientX, touch.clientY);
  }, true);
  document.addEventListener("pointerup", (event) => {
    if (isTap(event.clientX, event.clientY)) noteTap(event.clientX, event.clientY);
  }, true);
  document.addEventListener("touchend", (event) => {
    const touch = event.changedTouches[0];
    if (touch && isTap(touch.clientX, touch.clientY)) noteTap(touch.clientX, touch.clientY);
  }, true);
}
function clipCoverLayers(videoTarget, clipHeight) {
  const rect = videoTarget.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const inset = bottomInsetMap.get(videoTarget) ?? 0;
  const probeYs = [rect.bottom - inset - CONTROL_ZONE_HEIGHT / 2, rect.bottom - clipHeight / 2];
  const probeXs = [0.15, 0.5, 0.85].map((share) => rect.x + rect.width * share);
  for (const probeY of probeYs) {
    for (const probeX of probeXs) {
      for (const node of document.elementsFromPoint(probeX, probeY)) {
        if (node === videoTarget) break;
        if (!(node instanceof HTMLElement)) continue;
        if (node instanceof HTMLVideoElement || node.querySelector("video")) {
          if (node.style.clipPath) node.style.clipPath = "";
          continue;
        }
        const nodeRect = node.getBoundingClientRect();
        if (nodeRect.width >= videoTarget.clientWidth * 0.6 && nodeRect.bottom >= rect.bottom - clipHeight) {
          node.style.clipPath = `inset(0 0 ${clipHeight}px 0)`;
          rememberStripStyled(videoTarget, node);
        }
      }
    }
  }
}
function fadeClippedGradients(videoPlayerMaskDiv, videoTarget, clipHeight) {
  if (videoPlayerMaskDiv.dataset.customGradientFaded === String(clipHeight)) return;
  const clipLine = videoPlayerMaskDiv.getBoundingClientRect().bottom - clipHeight;
  for (const node of videoPlayerMaskDiv.querySelectorAll("div, span")) {
    if (!getComputedStyle(node).backgroundImage.includes("gradient")) continue;
    const rect = node.getBoundingClientRect();
    if (rect.width < videoTarget.clientWidth * 0.8) continue;
    const offset = Math.max(0, Math.round(rect.bottom - clipLine));
    const fade = `linear-gradient(to top, transparent ${offset}px, black ${offset + clipHeight}px)`;
    node.style.maskImage = fade;
    node.style.webkitMaskImage = fade;
    rememberStripStyled(videoTarget, node);
  }
  videoPlayerMaskDiv.dataset.customGradientFaded = String(clipHeight);
}
function enableNativeControls(videoTarget) {
  if (videoTarget.dataset.customControlsAttached === "true") {
    if (!videoTarget.controls) videoTarget.controls = true;
    return;
  }
  videoTarget.removeAttribute("controls");
  void videoTarget.offsetHeight;
  videoTarget.setAttribute("controls", "");
  videoTarget.dataset.customControlsAttached = "true";
}
function findVideoPlayerMask(videoTarget) {
  const videoRect = videoTarget.getBoundingClientRect();
  if (videoRect.width === 0 || videoRect.height === 0) return null;
  let node = videoTarget.parentElement;
  for (let depth = 0; depth < 12 && node; depth++) {
    const candidates = [...node.querySelectorAll('div[role="group"]')].map((group) => ({ group, rect: group.getBoundingClientRect() })).filter(
      ({ rect }) => Math.abs(rect.width - videoRect.width) < 40 && Math.abs(rect.height - videoRect.height) < 40
    ).sort(
      (a, b) => Math.abs(a.rect.top - videoRect.top) + Math.abs(a.rect.left - videoRect.left) - (Math.abs(b.rect.top - videoRect.top) + Math.abs(b.rect.left - videoRect.left))
    );
    if (candidates.length) return candidates[0].group;
    node = node.parentElement;
  }
  return null;
}
function handleStoriesVideoVolumeChange(e) {
  const target = e.target;
  if (!(target instanceof HTMLVideoElement)) return;
  if (volumeChangeGuard.get(target)) return;
  volumeChangeGuard.set(target, true);
  try {
    const sectionNode = target.closest("section");
    if (!sectionNode) return;
    const isMutingBtn = sectionNode.querySelector(audioIsMutedSVGPath);
    const isUnmutingBtn = sectionNode.querySelector(audioIsPlayingSVGPath);
    const newEvent = new MouseEvent("click", {
      view: window,
      bubbles: true,
      cancelable: true
    });
    if (!target.muted && isMutingBtn) {
      isMutingBtn.dispatchEvent(newEvent);
    }
    if (target.muted && isUnmutingBtn) {
      isUnmutingBtn.dispatchEvent(newEvent);
    }
  } finally {
    setTimeout(() => {
      volumeChangeGuard.set(target, false);
    }, 100);
  }
}
function handleVideVolumeChange(e, groupDiv) {
  const videoTarget = e.target;
  if (!(videoTarget instanceof HTMLVideoElement)) return;
  if (volumeChangeGuard.get(videoTarget)) return;
  volumeChangeGuard.set(videoTarget, true);
  try {
    const isMutingBtn = groupDiv.querySelector(audioIsMutedSVGPath);
    const isUnmutingBtn = groupDiv.querySelector(audioIsPlayingSVGPath) || groupDiv.querySelector(unmutedSVGPath);
    const newEvent = new MouseEvent("click", {
      view: window,
      bubbles: true,
      cancelable: true
    });
    if (!videoTarget.muted && isMutingBtn) {
      isMutingBtn.dispatchEvent(newEvent);
    }
    if (videoTarget.muted && isUnmutingBtn) {
      isUnmutingBtn.dispatchEvent(newEvent);
    }
  } finally {
    setTimeout(() => {
      volumeChangeGuard.set(videoTarget, false);
    }, 100);
  }
}
function handleVideoMaskClip(videoPlayerMaskDiv, videoTarget, customOptions = {}) {
  enableNativeControls(videoTarget);
  if (videoTarget.style.clipPath) videoTarget.style.clipPath = "";
  if (videoTarget.dataset.customVolumeAttached !== "true") {
    const handler = customOptions.onVolumeChange ? customOptions.onVolumeChange : (event) => {
      handleVideVolumeChange(event, videoPlayerMaskDiv);
    };
    videoTarget.addEventListener("volumechange", handler);
    videoTarget.dataset.customVolumeAttached = "true";
  }
  if (checkType() !== "pc") {
    keepSoundThroughTaps(videoTarget);
    hideSoundTapBadge(videoTarget);
    if (customOptions.keepPlayingOnTap) keepPlaybackThroughTaps(videoTarget);
  }
  const bottomInset = checkType() === "pc" ? 0 : measureBottomInset(videoTarget);
  bottomInsetMap.set(videoTarget, bottomInset);
  applyBottomInset(videoTarget, bottomInset);
  const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const clipHeight = CONTROL_STRIP_REM * rootFontSize + bottomInset;
  playerContext.set(videoTarget, { mask: videoPlayerMaskDiv, bottomDiv: customOptions.bottomDiv });
  if (checkType() !== "pc" && !controlsWanted()) {
    clearStripStyling(videoTarget, videoPlayerMaskDiv);
    return;
  }
  if (!videoPlayerMaskDiv.contains(videoTarget)) {
    videoPlayerMaskDiv.style.clipPath = `inset(0 0 ${clipHeight}px 0)`;
    rememberStripStyled(videoTarget, videoPlayerMaskDiv);
  }
  clipCoverLayers(videoTarget, clipHeight);
  fadeClippedGradients(videoPlayerMaskDiv, videoTarget, clipHeight);
  makeVideoHoverable(videoTarget);
}

// src/content/post-detail.ts
var import_dayjs = __toESM(require_dayjs_min(), 1);
async function fetchVideoURL(containerNode, videoElem) {
  const poster = videoElem.getAttribute("poster");
  const timeNodes = containerNode.querySelectorAll("time");
  const posterUrl = timeNodes[timeNodes.length - 1].parentNode.parentNode.href;
  const posterPattern = /\/([^/?]*)\?/;
  const posterMatch = poster?.match(posterPattern);
  const postFileName = posterMatch?.[1];
  const resp = await fetch(posterUrl);
  const content = await resp.text();
  const pattern = new RegExp(`${postFileName}.*?video_versions.*?url":("[^"]*")`, "s");
  const match = content.match(pattern);
  let videoUrl = JSON.parse(match?.[1] ?? "");
  videoUrl = videoUrl.replace(/^(?:https?:\/\/)?(?:[^@/\n]+@)?(?:www\.)?([^:/?\n]+)/g, "https://scontent.cdninstagram.com");
  videoElem.setAttribute("videoURL", videoUrl);
  return videoUrl;
}
var getVideoSrc = async (containerNode, videoElem) => {
  let url = videoElem.getAttribute("src");
  if (videoElem.hasAttribute("videoURL")) {
    url = videoElem.getAttribute("videoURL");
  } else if (url === null || url.includes("blob")) {
    url = await fetchVideoURL(containerNode, videoElem);
  }
  return url;
};
async function getUrl(containerNode) {
  const pathnameList = window.location.pathname.split("/").filter((e) => e);
  const isPostDetailWithNameInUrl = pathnameList.length === 3 && pathnameList[1] === "p";
  const mediaList = containerNode.querySelectorAll("li[style][class]");
  let url, res;
  let mediaIndex = -1;
  if (mediaList.length === 0) {
    res = await getUrlFromInfoApi(containerNode);
    url = res?.url;
    if (!url) {
      const videoElem = containerNode.querySelector("article  div > video");
      const imgElem = containerNode.querySelector("article  div[role] div > img");
      if (videoElem) {
        if (videoElem) {
          url = await getVideoSrc(containerNode, videoElem);
        }
      } else if (imgElem) {
        url = imgElem.getAttribute("src");
      } else {
        console.log("Err: not find media at handle post single");
      }
    }
  } else {
    const idxFromUrl = new URLSearchParams(window.location.search).get("img_index");
    if (idxFromUrl) {
      mediaIndex = +idxFromUrl - 1;
    } else {
      let dotsList;
      if (checkType() === "pc") {
        dotsList = isPostDetailWithNameInUrl ? containerNode.querySelectorAll("article>div>div:nth-child(1)>div>div:nth-child(2)>div") : containerNode.querySelectorAll("div[role=button]>div>div>div>div>div>div:nth-child(2)>div");
      } else {
        dotsList = containerNode.querySelectorAll(`article>div>div:nth-child(2)>div>div:nth-child(2)>div`);
      }
      mediaIndex = [...dotsList].findIndex((i) => i.classList.length === 2);
      if (mediaIndex == -1) {
        console.warn("No media index found.");
        mediaIndex = 0;
      }
    }
    res = await getUrlFromInfoApi(containerNode, mediaIndex);
    url = res?.url;
    if (!url) {
      const listElements = [
        ...containerNode.querySelectorAll(
          `:scope > div > div:nth-child(1) > div > div:nth-child(1) ul li[style*="translateX"]`
        )
      ];
      const listElementWidth = Math.max(...listElements.map((element) => element.clientWidth));
      const positionsMap = listElements.reduce((result, element) => {
        const position = Math.round(Number(element.style.transform.match(/-?(\d+)/)?.[1]) / listElementWidth);
        return { ...result, [position]: element };
      }, {});
      const node = positionsMap[mediaIndex];
      const videoElem = node.querySelector("video");
      const imgElem = node.querySelector("img");
      if (videoElem) {
        url = await getVideoSrc(containerNode, videoElem);
      } else if (imgElem) {
        url = imgElem.getAttribute("src");
      }
    }
  }
  return { url, res, mediaIndex };
}
async function postDetailOnClicked(target) {
  const containerNode = document.querySelector("section main");
  if (!containerNode) return;
  const { setting_format_use_indexing } = storageCache.settings;
  try {
    if (target.className.includes("zip-btn")) {
      const { handleZipDownload } = await import("../zip-GPMPNLYS.js");
      return handleZipDownload(containerNode);
    }
    const data = await getUrl(containerNode);
    if (!data?.url) throw new Error("post detail cannot get url");
    const { url, res, mediaIndex } = data;
    console.log("url", url);
    if (target.className.includes("download-btn")) {
      let postTime, posterName;
      if (res) {
        posterName = res.owner;
        postTime = import_dayjs.default.unix(res.taken_at);
      } else {
        postTime = document.querySelector("time")?.getAttribute("datetime");
        const name = document.querySelector(
          "section main>div>div>div>div:nth-child(2)>div>div>div>div:nth-child(2)>div>div>div"
        );
        if (name) {
          posterName = name.innerText || posterName;
        }
      }
      downloadResource({
        url,
        username: posterName,
        datetime: (0, import_dayjs.default)(postTime),
        // for carousel, use the id of the current media instead of the post id
        id: res?.origin_data && res.id || getMediaName(url),
        index: setting_format_use_indexing && mediaIndex !== void 0 && mediaIndex >= 0 ? mediaIndex + 1 : void 0,
        type: "POST" /* Post */
      });
    } else {
      openInNewTab(url);
    }
  } catch (e) {
    alert("Post Detail Download Failed!");
    console.log(`Uncaught in postDetailOnClicked(): ${e}
${e.stack}`);
  }
}

// src/content/post.ts
async function fetchVideoURL2(articleNode, videoElem) {
  const poster = videoElem.getAttribute("poster");
  const timeNodes = articleNode.querySelectorAll("time");
  const posterUrl = timeNodes[timeNodes.length - 1].parentNode.parentNode.href;
  const posterPattern = /\/([^/?]*)\?/;
  const posterMatch = poster?.match(posterPattern);
  const postFileName = posterMatch?.[1];
  const resp = await fetch(posterUrl);
  const content = await resp.text();
  const pattern = new RegExp(`${postFileName}.*?video_versions.*?url":("[^"]*")`, "s");
  const match = content.match(pattern);
  let videoUrl = JSON.parse(match?.[1] ?? "");
  videoUrl = videoUrl.replace(/^(?:https?:\/\/)?(?:[^@/\n]+@)?(?:www\.)?([^:/?\n]+)/g, "https://scontent.cdninstagram.com");
  videoElem.setAttribute("videoURL", videoUrl);
  return videoUrl;
}
var getVideoSrc2 = async (articleNode, videoElem) => {
  let url = videoElem.getAttribute("src");
  if (videoElem.hasAttribute("videoURL")) {
    url = videoElem.getAttribute("videoURL");
  } else if (url === null || url.includes("blob")) {
    url = await fetchVideoURL2(articleNode, videoElem);
  }
  return url;
};
async function postGetUrl(articleNode) {
  let url, res;
  let mediaIndex = -1;
  if (articleNode.querySelectorAll("li[style][class]").length === 0) {
    res = await getUrlFromInfoApi(articleNode);
    url = res?.url;
    if (!url) {
      const videoElem = articleNode.querySelector("article  div > video");
      const imgElem = articleNode.querySelector("article  div[role] div > img");
      if (videoElem) {
        if (videoElem) {
          url = await getVideoSrc2(articleNode, videoElem);
        }
      } else if (imgElem) {
        url = imgElem.getAttribute("src");
      } else {
        console.log("Err: not find media at handle post single");
      }
    }
  } else {
    const isPostView = window.location.pathname.startsWith("/p/");
    const idxFromUrl = new URLSearchParams(window.location.search).get("img_index");
    if (idxFromUrl) {
      mediaIndex = +idxFromUrl - 1;
    } else {
      let dotsList;
      if (isPostView) {
        dotsList = articleNode.querySelectorAll(`:scope>div>div:nth-child(1)>div>div>div:nth-child(2)>div`);
      } else {
        if (checkType() === "pc") {
          dotsList = articleNode.querySelector("button[aria-current]")?.parentNode?.children || [];
        } else {
          dotsList = articleNode.querySelectorAll(`:scope > div > div:nth-child(2) > div>div>div>div>div>div>div:nth-child(2)>div`);
        }
      }
      if (dotsList.length === 0) {
        console.warn("cannot get dotsList!");
        const imgList = articleNode.querySelectorAll(`${isPostView ? ":scope>div>div:nth-child(1)" : ""} li img`);
        const { x, right } = articleNode.getBoundingClientRect();
        for (const item of [...imgList]) {
          const rect = item.getBoundingClientRect();
          if (rect.x > x && rect.right < right) {
            url = item.getAttribute("src");
            return { url };
          }
        }
        return null;
      }
      mediaIndex = getCurrentStepFromDotsList(dotsList);
      if (mediaIndex == -1) {
        console.warn("No media index found.");
        mediaIndex = 0;
      }
    }
    res = await getUrlFromInfoApi(articleNode, mediaIndex);
    url = res?.url;
    if (!url) {
      console.warn("get media url from api failed, fallback to html attr");
      const listElements = [
        ...articleNode.querySelectorAll(
          `:scope > div > div:nth-child(${isPostView ? 1 : 2}) > div > div:nth-child(1) ul li[style*="translateX"]`
        )
      ];
      const listElementWidth = Math.max(...listElements.map((element) => element.clientWidth));
      const positionsMap = listElements.reduce((result, element) => {
        const position = Math.round(Number(element.style.transform.match(/-?(\d+)/)?.[1]) / listElementWidth);
        return { ...result, [position]: element };
      }, {});
      const node = positionsMap[mediaIndex];
      const videoElem = node.querySelector("video");
      const imgElem = node.querySelector("img");
      if (videoElem) {
        url = await getVideoSrc2(articleNode, videoElem);
      } else if (imgElem) {
        url = imgElem.getAttribute("src");
      }
    }
  }
  return { url, res, mediaIndex };
}
async function postOnClicked(target) {
  const { setting_format_use_indexing } = storageCache.settings;
  try {
    const articleNode = getParentArticleNode(target);
    if (!articleNode) throw new Error("Cannot find article node");
    if (target.className.includes("zip-btn")) {
      const { handleZipDownload } = await import("../zip-GPMPNLYS.js");
      return handleZipDownload(articleNode);
    }
    const data = await postGetUrl(articleNode);
    if (!data?.url) throw new Error("post cannot get url");
    const { url, res, mediaIndex } = data;
    console.log("post url=", url);
    if (target.className.includes("download-btn")) {
      let postTime, posterName;
      if (res) {
        posterName = res.owner;
        postTime = import_dayjs2.default.unix(res.taken_at);
      } else {
        postTime = articleNode.querySelector("time")?.getAttribute("datetime");
        posterName = articleNode.querySelector("a")?.getAttribute("href")?.replace(/\//g, "");
        const tagNode = document.querySelector(
          'path[d="M21.334 23H2.666a1 1 0 0 1-1-1v-1.354a6.279 6.279 0 0 1 6.272-6.272h8.124a6.279 6.279 0 0 1 6.271 6.271V22a1 1 0 0 1-1 1ZM12 13.269a6 6 0 1 1 6-6 6.007 6.007 0 0 1-6 6Z"]'
        );
        if (tagNode) {
          const name = document.querySelector("article header>div:nth-child(2) span");
          if (name) {
            posterName = name.innerText || posterName;
          }
        }
      }
      downloadResource({
        url,
        username: posterName,
        datetime: (0, import_dayjs2.default)(postTime),
        // for carousel, use the id of the current media instead of the post id
        id: res?.origin_data && res.id || getMediaName(url),
        index: setting_format_use_indexing && mediaIndex !== void 0 && mediaIndex >= 0 ? mediaIndex + 1 : void 0,
        type: "POST" /* Post */
      });
    } else {
      openInNewTab(url);
    }
  } catch (e) {
    alert("post get media failed!");
    console.log(`Uncaught in postOnClicked(): ${e}
${e.stack}`);
  }
}
var PostPageHandler = class {
  match(url, pathnameList) {
    const isPostDetailWithNameInUrl = pathnameList.length === 3 && pathnameList[1] === "p";
    const isReelDetailWithNameInUrl = pathnameList.length === 3 && pathnameList[1] === "reel";
    return url.pathname.startsWith("/p/") || isPostDetailWithNameInUrl || isReelDetailWithNameInUrl || url.pathname.startsWith("/tv/");
  }
  process(iconColor) {
    const dialogNode = document.querySelector('div[role="dialog"]');
    const wrapperNode = dialogNode ?? document.querySelector("section main");
    const tagNode = document.querySelector(tagIconSelector);
    this.handleVideo(dialogNode);
    if (tagNode) {
      if (wrapperNode) {
        wrapperNode.querySelectorAll("img").forEach((img) => {
          const emptyNode = img.parentElement?.nextElementSibling;
          if (emptyNode instanceof HTMLDivElement && emptyNode.childNodes.length === 0) {
            emptyNode.style.pointerEvents = "none";
          }
        });
      }
    } else if (dialogNode) {
      dialogNode.querySelectorAll("img").forEach((img) => {
        img.style.zIndex = "999";
      });
    } else {
      document.querySelector("main > div > div")?.querySelectorAll("img").forEach((img) => img.style.zIndex = "999");
    }
    const likeBtn = wrapperNode?.querySelector(likeIconSelector);
    const btnsContainer = document.querySelector('div[role="presentation"] section') || document.querySelector('main[role="main"] section') || likeBtn?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode;
    if (btnsContainer instanceof HTMLElement && btnsContainer.getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
      addCustomBtn(window.getComputedStyle(btnsContainer).display == "grid" ? btnsContainer.firstElementChild : btnsContainer, iconColor);
    }
  }
  async onCustomButtonClick(target) {
    if (document.querySelector('div[role="dialog"]')) {
      return postOnClicked(target);
    } else {
      return postDetailOnClicked(target);
    }
  }
  handleVideo(dialogNode) {
    const { setting_enable_video_controls } = storageCache.settings;
    if (!setting_enable_video_controls) return;
    const videos = (dialogNode || document).querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const videoPlayerMaskDiv = videos[i].closest('[tabindex="-1"]')?.querySelector('div[role="group"]');
      if (videoPlayerMaskDiv instanceof HTMLDivElement) {
        handleVideoMaskClip(videoPlayerMaskDiv, videos[i], { keepPlayingOnTap: true });
      }
    }
  }
};

// src/content/stories.ts
var import_dayjs4 = __toESM(require_dayjs_min(), 1);

// src/content/highlights.ts
var import_dayjs3 = __toESM(require_dayjs_min(), 1);
function findHighlight(obj) {
  for (const key in obj) {
    if (key === "xdt_api__v1__feed__reels_media__connection") {
      return obj[key];
    } else if (typeof obj[key] === "object" && obj[key] !== null) {
      const result = findHighlight(obj[key]);
      if (result) {
        return result;
      }
    }
  }
}
async function highlightsOnClicked(target, containerNode) {
  const sectionNode = getParentSectionNode(target) || containerNode;
  if (!sectionNode) {
    console.warn("cannot find section node");
    return;
  }
  const pathname = window.location.pathname;
  const pathnameArr = pathname.split("/");
  const { setting_format_use_indexing } = storageCache.settings;
  const final = (url, filenameObj) => {
    if (target.className.includes("download-btn")) {
      if (filenameObj) {
        downloadResource({
          url,
          ...filenameObj,
          type: "HGHT" /* Highlight */
        });
      } else {
        let posterName = "highlights";
        for (const item of sectionNode.querySelectorAll("a[role=link]")) {
          const hrefArr = item.getAttribute("href")?.split("/").filter((_) => _);
          if (hrefArr?.length === 1) {
            posterName = hrefArr[0];
            break;
          }
        }
        const postTime = [...sectionNode.querySelectorAll("time")].find((i) => i.classList.length !== 0)?.getAttribute("datetime");
        downloadResource({
          url,
          username: posterName,
          datetime: postTime,
          id: getMediaName(url),
          type: "HGHT" /* Highlight */
        });
      }
    } else {
      openInNewTab(url);
    }
  };
  let mediaIndex = 0;
  const handleMedias = (data) => {
    const media = data.items[mediaIndex];
    const url = getHighestResolutionVideoUrl(media) ?? getHighestResolutionImageUrl(media);
    final(url, {
      username: data.user.username,
      datetime: import_dayjs3.default.unix(media.taken_at),
      id: data.id,
      index: setting_format_use_indexing ? mediaIndex + 1 : void 0
    });
  };
  target.parentElement?.firstElementChild?.querySelectorAll(":scope>div").forEach((i, idx) => {
    if (i.childNodes.length === 1) {
      mediaIndex = idx;
    }
  });
  const { reels_media, highlights_data } = await chrome.storage.local.get(["reels_media", "highlights_data"]);
  if (checkType() === "android") {
    const itemOnAndroid = (reels_media || []).find((i) => i.id === "highlight:" + pathnameArr[3]);
    if (itemOnAndroid) {
      handleMedias(itemOnAndroid);
      return;
    }
    for (const item of sectionNode.querySelectorAll("img")) {
      if (item.srcset !== "") {
        final(item.src);
        return;
      }
    }
  }
  const localData = new Map(highlights_data || []).get("highlight:" + pathnameArr[3]);
  if (localData) {
    handleMedias(localData);
    return;
  }
  for (const script of window.document.scripts) {
    try {
      const innerHTML = script.innerHTML;
      const data = JSON.parse(innerHTML);
      if (innerHTML.includes("xdt_api__v1__feed__reels_media__connection")) {
        const res = findHighlight(data);
        if (res) {
          handleMedias(res.edges[0].node);
          return;
        }
      }
    } catch {
    }
  }
  const videoUrl = sectionNode.querySelector("video")?.getAttribute("src");
  if (videoUrl) {
    final(videoUrl);
    return;
  }
  for (const item of sectionNode.querySelectorAll('img[referrerpolicy="origin-when-cross-origin"]')) {
    if (item.classList.length > 1) {
      final(item.src);
      return;
    }
  }
  alert("download highlights failed!");
}

// src/content/stories.ts
async function storyGetUrl(target, sectionNode) {
  const res = await getUrlFromInfoApi(target);
  let url = res?.url;
  if (!url) {
    if (sectionNode.querySelector("video > source")) {
      url = sectionNode.querySelector("video > source").getAttribute("src");
    } else if (sectionNode.querySelector('img[decoding="sync"]')) {
      const img = sectionNode.querySelector('img[decoding="sync"]');
      url = img.srcset.split(/ \d+w/g)[0].trim();
      if (url && url.length > 0) {
        return url;
      }
      url = sectionNode.querySelector('img[decoding="sync"]').getAttribute("src");
    } else if (sectionNode.querySelector("video")) {
      url = sectionNode.querySelector("video").getAttribute("src");
    }
  }
  return url;
}
function findRootView(obj) {
  for (const key in obj) {
    if (key === "rootView") {
      return obj[key];
    } else if (typeof obj[key] === "object" && obj[key] !== null) {
      const result = findRootView(obj[key]);
      if (result) {
        return result;
      }
    }
  }
}
function findStories(obj) {
  for (const key in obj) {
    if (key === "xdt_api__v1__feed__reels_media") {
      return obj[key];
    } else if (typeof obj[key] === "object" && obj[key] !== null) {
      const result = findStories(obj[key]);
      if (result) {
        return result;
      }
    }
  }
}
var StoriesPageHandler = class {
  isHighLights = false;
  containerNode = null;
  match(url) {
    return url.pathname.startsWith("/stories/");
  }
  process() {
    this.isHighLights = window.location.pathname.startsWith("/stories/highlights/");
    const node = document.querySelector("section")?.querySelector('img[decoding="sync"]')?.nextSibling;
    if (node instanceof HTMLDivElement) {
      node.style.pointerEvents = "none";
    }
    let wrapperDiv = document.querySelector("body>div:not([hidden])>div>div>div:not([hidden])>div:not([hidden])>div>div section");
    if (checkType() == "android") {
      wrapperDiv = document.querySelector("body>div:not([hidden])>div>div>div:not([hidden])>div:not([hidden])>div>div>div>div");
    }
    if (!wrapperDiv) {
      return;
    }
    this.containerNode = wrapperDiv;
    const storyMenuBtn = wrapperDiv.querySelector("svg circle");
    if (storyMenuBtn && wrapperDiv?.getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
      addCustomBtn(storyMenuBtn.parentNode?.parentNode?.parentNode?.parentNode?.parentNode, "white");
    }
    this.handleVideo(wrapperDiv);
  }
  async onCustomButtonClick(target) {
    if (this.isHighLights) {
      return highlightsOnClicked(target, this.containerNode);
    }
    const pathname = window.location.pathname;
    const pathnameArr = pathname.split("/").filter((e) => e);
    const posterName = pathnameArr[1];
    const { setting_format_use_indexing } = storageCache.settings;
    const handleMedia2 = (item, mediaIndex) => {
      const media = item.items[mediaIndex];
      if (!media) return false;
      if (import_dayjs4.default.unix(media.expiring_at).isBefore((0, import_dayjs4.default)())) {
        return false;
      }
      const url = getHighestResolutionVideoUrl(media) ?? getHighestResolutionImageUrl(media);
      const final = (obj) => {
        if (target.className.includes("download-btn")) {
          downloadResource({ ...obj, type: "STOR" /* Story */ });
        } else {
          openInNewTab(obj.url);
        }
      };
      final({
        url,
        username: item.user.username,
        datetime: import_dayjs4.default.unix(media.taken_at),
        id: item.id,
        index: setting_format_use_indexing ? mediaIndex + 1 : void 0
      });
      return true;
    };
    const { stories_reels_media, stories_user_ids, reels_media } = await chrome.storage.local.get([
      "stories_reels_media",
      "stories_user_ids",
      "reels_media"
    ]);
    const stories_reels_media_data = new Map(stories_reels_media || []);
    if (pathnameArr.length === 2) {
      let mediaIndex = 0;
      const steps = target.parentElement.firstElementChild.querySelectorAll(":scope>div");
      if (steps.length > 1) {
        steps.forEach((item, index) => {
          if (item.childNodes.length === 1) {
            mediaIndex = index;
          }
        });
      }
      if (window.history.length <= 2) {
        for (const script of window.document.scripts) {
          try {
            const innerHTML = script.innerHTML;
            const data = JSON.parse(innerHTML);
            if (innerHTML.includes("xdt_api__v1__feed__reels_media")) {
              const res = findStories(data);
              if (res) {
                handleMedia2(res.reels_media[0], mediaIndex);
                return;
              }
            }
          } catch {
          }
        }
      }
      const user_id = new Map(stories_user_ids || []).get(posterName);
      if (typeof user_id === "string") {
        const item = stories_reels_media_data.get(user_id);
        if (item && steps.length === item.items.length) {
          const result = handleMedia2(item, mediaIndex);
          if (result) return;
        }
      }
      for (const script of window.document.scripts) {
        try {
          const innerHTML = script.innerHTML;
          const data = JSON.parse(innerHTML);
          if (innerHTML.includes("rootView")) {
            const rootViewData = findRootView(data);
            const id = rootViewData?.props.media_owner_id || rootViewData?.props.id;
            const item = stories_reels_media_data.get(id);
            if (item) {
              handleMedia2(item, mediaIndex);
              return;
            }
          }
        } catch {
        }
      }
    } else {
      const mediaId = pathnameArr.at(-1);
      for (const item2 of [...stories_reels_media_data.values()]) {
        for (let i = 0; i < item2.items.length; i++) {
          if (item2.items[i].pk === mediaId) {
            const result = handleMedia2(item2, i);
            if (result) return;
          }
        }
      }
      for (const script of window.document.scripts) {
        try {
          const innerHTML = script.innerHTML;
          const data = JSON.parse(innerHTML);
          if (innerHTML.includes("xdt_api__v1__feed__reels_media")) {
            const res = findStories(data);
            if (res) {
              handleMedia2(
                res.reels_media[0],
                res.reels_media[0].items.findIndex((i) => i.pk === mediaId)
              );
              return;
            }
          }
        } catch {
        }
      }
      const item = (reels_media || []).find((i) => i.media_ids?.includes(mediaId));
      if (item) {
        handleMedia2(item, item.media_ids.indexOf(mediaId));
        return;
      }
      const sectionNode = getParentSectionNode(target);
      if (!sectionNode) return;
      const url = await storyGetUrl(target, sectionNode);
      if (url) {
        const postTime = sectionNode.querySelector("time")?.getAttribute("datetime");
        if (target.className.includes("download-btn")) {
          downloadResource({
            url,
            username: posterName,
            datetime: (0, import_dayjs4.default)(postTime),
            id: getMediaName(url),
            type: "STOR" /* Story */
          });
        } else {
          openInNewTab(url);
        }
      }
    }
  }
  handleVideo(wrapperDiv) {
    if (!storageCache.settings.setting_enable_video_controls) {
      return;
    }
    const videos = wrapperDiv.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const videoPlayerMaskDiv = videos[i].closest("section")?.querySelector('div[role="group"]');
      if (videoPlayerMaskDiv instanceof HTMLDivElement) {
        handleVideoMaskClip(videoPlayerMaskDiv, videos[i], {
          onVolumeChange: handleStoriesVideoVolumeChange,
          bottomDiv: wrapperDiv.querySelector(shareIconSelector)?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode
        });
      }
    }
  }
};

// src/content/reels.ts
var import_dayjs5 = __toESM(require_dayjs_min(), 1);
function findReels(obj) {
  for (const key in obj) {
    if (key === "xdt_api__v1__clips__home__connection_v2") {
      return obj[key];
    } else if (typeof obj[key] === "object" && obj[key] !== null) {
      const result = findReels(obj[key]);
      if (result) {
        return result;
      }
    }
  }
}
var ReelsPageHandler = class {
  match(url) {
    return url.pathname.startsWith("/reels/");
  }
  process(iconColor) {
    this.handleVideo();
    const reelsList = checkType() === "pc" ? document.querySelectorAll("section>main>div>div") : document.querySelectorAll("section>main>div>div>div");
    for (const item of reelsList) {
      const likeBtn = item.querySelector(likeIconSelector);
      if (likeBtn && item.getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
        addCustomBtn(
          likeBtn.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode,
          checkType() === "pc" ? iconColor : "white",
          "before"
        );
      }
    }
  }
  async onCustomButtonClick(target) {
    const final = (obj) => {
      if (target.className.includes("download-btn")) {
        downloadResource({ ...obj, type: "REEL" /* Reel */ });
      } else {
        openInNewTab(obj.url);
      }
    };
    const handleMedia2 = (media2) => {
      const url = getHighestResolutionVideoUrl(media2) ?? getHighestResolutionImageUrl(media2);
      final({
        url,
        username: media2.user.username,
        datetime: import_dayjs5.default.unix(media2.taken_at),
        id: getMediaName(url)
      });
    };
    const code = window.location.pathname.split("/").at(-2);
    const { reels_edges_data } = await chrome.storage.local.get(["reels_edges_data"]);
    const media = new Map(reels_edges_data || []).get(code);
    if (media) {
      handleMedia2(media);
      return;
    }
    const scripts = await fetchHtml();
    for (const script of [...window.document.scripts, ...scripts]) {
      try {
        const innerHTML = script.innerHTML;
        const data = JSON.parse(innerHTML);
        if (innerHTML.includes("xdt_api__v1__clips__home__connection_v2")) {
          const res = findReels(data);
          if (res) {
            for (const item of res.edges) {
              if (item.node.media.code === code) {
                handleMedia2(item.node.media);
                return;
              }
            }
          }
        }
      } catch {
      }
    }
    const wrapperNode = target.parentNode.parentNode;
    try {
      const res = await getUrlFromInfoApi(wrapperNode);
      if (!res) return;
      console.log("url", res.url);
      final({
        url: res.url,
        username: res.owner,
        datetime: import_dayjs5.default.unix(res.taken_at),
        id: getMediaName(res.url)
      });
    } catch (e) {
      alert("Reels Download Failed!");
      console.log(`Uncaught in postDetailOnClicked(): ${e}
${e.stack}`);
      return;
    }
  }
  handleVideo() {
    if (!storageCache.settings.setting_enable_video_controls) {
      return;
    }
    const handled = /* @__PURE__ */ new Set();
    const points = document.querySelector('svg polyline[points="20.643 3.357 12 12 3.353 20.647"]');
    if (points) {
      const listDiv = points.closest('div[tabindex="-1"]')?.children[1];
      if (listDiv) {
        for (const wrapperDiv of listDiv.children) {
          const videoTarget = wrapperDiv.querySelector("video");
          if (videoTarget instanceof HTMLVideoElement) {
            const videoPlayerDiv = wrapperDiv.querySelector('div[role="group"]');
            if (videoPlayerDiv instanceof HTMLDivElement) {
              handleVideoMaskClip(videoPlayerDiv, videoTarget, { bottomDiv: videoPlayerDiv.firstElementChild?.firstElementChild });
              handled.add(videoTarget);
            }
          }
        }
      }
    } else {
      const mainDiv = document.querySelector("main");
      if (mainDiv) {
        for (const videoContainer of mainDiv.firstElementChild.children) {
          const videoPlayerDiv = videoContainer.querySelector('div[role="group"]');
          const videoTarget = videoContainer.querySelector("video");
          if (videoPlayerDiv instanceof HTMLDivElement && videoTarget) {
            handleVideoMaskClip(videoPlayerDiv, videoTarget, { bottomDiv: videoPlayerDiv.firstElementChild?.firstElementChild });
            handled.add(videoTarget);
          }
        }
      }
    }
    for (const videoTarget of document.querySelectorAll("video")) {
      if (handled.has(videoTarget)) continue;
      const videoPlayerDiv = findVideoPlayerMask(videoTarget);
      if (videoPlayerDiv) {
        handleVideoMaskClip(videoPlayerDiv, videoTarget, { bottomDiv: videoPlayerDiv.firstElementChild?.firstElementChild });
      }
    }
  }
};

// src/content/profile-reel.ts
var import_dayjs6 = __toESM(require_dayjs_min(), 1);
async function fetchVideoURL3(containerNode, videoElem) {
  const poster = videoElem.getAttribute("poster");
  const timeNodes = containerNode.querySelectorAll("time");
  const posterUrl = timeNodes[timeNodes.length - 1].parentNode.parentNode.href;
  const posterPattern = /\/([^/?]*)\?/;
  const posterMatch = poster?.match(posterPattern);
  const postFileName = posterMatch?.[1];
  const resp = await fetch(posterUrl);
  const content = await resp.text();
  const pattern = new RegExp(`${postFileName}.*?video_versions.*?url":("[^"]*")`, "s");
  const match = content.match(pattern);
  let videoUrl = JSON.parse(match?.[1] ?? "");
  videoUrl = videoUrl.replace(/^(?:https?:\/\/)?(?:[^@/\n]+@)?(?:www\.)?([^:/?\n]+)/g, "https://scontent.cdninstagram.com");
  videoElem.setAttribute("videoURL", videoUrl);
  return videoUrl;
}
var getVideoSrc3 = async (containerNode, videoElem) => {
  let url = videoElem.getAttribute("src");
  if (videoElem.hasAttribute("videoURL")) {
    url = videoElem.getAttribute("videoURL");
  } else if (url === null || url.includes("blob")) {
    url = await fetchVideoURL3(containerNode, videoElem);
  }
  return url;
};
async function getUrl2() {
  const containerNode = document.querySelector("section main");
  if (!containerNode) return;
  const pathnameList = window.location.pathname.split("/").filter((e) => e);
  const isPostDetailWithNameInUrl = pathnameList.length === 3 && pathnameList[1] === "p";
  const mediaList = containerNode.querySelectorAll("li[style][class]");
  let url, res;
  if (mediaList.length === 0) {
    res = await getUrlFromInfoApi(containerNode);
    url = res?.url;
    if (!url) {
      const videoElem = containerNode.querySelector("article  div > video");
      const imgElem = containerNode.querySelector("article  div[role] div > img");
      if (videoElem) {
        if (videoElem) {
          url = await getVideoSrc3(containerNode, videoElem);
        }
      } else if (imgElem) {
        url = imgElem.getAttribute("src");
      } else {
        console.log("Err: not find media at handle post single");
      }
    }
  } else {
    let dotsList;
    if (checkType() === "pc") {
      dotsList = isPostDetailWithNameInUrl ? containerNode.querySelectorAll("article>div>div:nth-child(1)>div>div:nth-child(2)>div") : containerNode.querySelectorAll("div[role=button]>div>div>div>div:nth-child(2)>div");
    } else {
      dotsList = containerNode.querySelectorAll(`div[role=button][aria-hidden="true"][tabindex="0"]>div>div>div>div:nth-child(2)>div`);
    }
    const mediaIndex = [...dotsList].findIndex((i) => i.classList.length === 2);
    res = await getUrlFromInfoApi(containerNode, mediaIndex);
    url = res?.url;
    if (!url) {
      const listElements = [
        ...containerNode.querySelectorAll(
          `:scope > div > div:nth-child(1) > div > div:nth-child(1) ul li[style*="translateX"]`
        )
      ];
      const listElementWidth = Math.max(...listElements.map((element) => element.clientWidth));
      const positionsMap = listElements.reduce((result, element) => {
        const position = Math.round(Number(element.style.transform.match(/-?(\d+)/)?.[1]) / listElementWidth);
        return { ...result, [position]: element };
      }, {});
      const node = positionsMap[mediaIndex];
      const videoElem = node.querySelector("video");
      const imgElem = node.querySelector("img");
      if (videoElem) {
        url = await getVideoSrc3(containerNode, videoElem);
      } else if (imgElem) {
        url = imgElem.getAttribute("src");
      }
    }
  }
  return { url, res };
}
var ReelPageHandler = class {
  match(url) {
    return url.pathname.startsWith("/reel/");
  }
  process(iconColor) {
    const dialogNode = document.querySelector('div[role="dialog"]');
    const node = dialogNode || document;
    const commentBtn = node.querySelector('path[d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"]');
    this.handleVideo(dialogNode);
    if (commentBtn && node.getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
      addCustomBtn(commentBtn.parentNode?.parentNode?.parentNode?.parentNode?.parentNode, iconColor, "before");
    }
  }
  async onCustomButtonClick(target) {
    const code = window.location.pathname.split("/").at(-2);
    const final = (obj) => {
      if (target.className.includes("download-btn")) {
        downloadResource({ ...obj, type: "REEL" /* Reel */ });
      } else {
        openInNewTab(obj.url);
      }
    };
    const getDataFromLocal = async () => {
      const {
        profile_reels_edges_data,
        id_to_username_map
      } = await chrome.storage.local.get(["profile_reels_edges_data", "id_to_username_map"]);
      const media = new Map(profile_reels_edges_data || []).get(code);
      if (media) {
        const url = getHighestResolutionVideoUrl(media) ?? getHighestResolutionImageUrl(media);
        const times = target.parentElement?.parentElement?.parentElement?.querySelectorAll("time");
        const time = times ? times[times.length - 1]?.getAttribute("datetime") : void 0;
        final({
          url,
          username: new Map(id_to_username_map || []).get(media.user.id) || document.querySelector("a")?.getAttribute("href")?.replace(/\//g, ""),
          datetime: time ? (0, import_dayjs6.default)(time) : void 0,
          id: getMediaName(url)
        });
        return true;
      }
      return false;
    };
    async function getDataFromScripts() {
      function findReel(obj) {
        for (const key in obj) {
          if (key === "xdt_api__v1__media__shortcode__web_info") {
            return obj[key];
          } else if (typeof obj[key] === "object" && obj[key] !== null) {
            const result = findReel(obj[key]);
            if (result) {
              return result;
            }
          }
        }
      }
      for (const script of [...window.document.scripts]) {
        try {
          const innerHTML = script.innerHTML;
          const data = JSON.parse(innerHTML);
          if (innerHTML.includes("xdt_api__v1__media__shortcode__web_info")) {
            const res = findReel(data);
            if (res) {
              for (const media of res.items) {
                if (media.code === code) {
                  const url = getHighestResolutionVideoUrl(media) ?? getHighestResolutionImageUrl(media);
                  final({
                    url,
                    username: media.user.username,
                    datetime: import_dayjs6.default.unix(media.taken_at),
                    id: getMediaName(url)
                  });
                  return;
                }
              }
            }
          }
        } catch {
        }
      }
    }
    try {
      const data = await getUrl2();
      if (!data?.url) throw new Error("profile reel cannot get url");
      const { url, res } = data;
      console.log("url", url);
      if (target.className.includes("download-btn")) {
        let postTime, posterName;
        if (res) {
          posterName = res.owner;
          postTime = res.taken_at * 1e3;
        } else {
          postTime = document.querySelector("time")?.getAttribute("datetime");
          const name = document.querySelector(
            "section main>div>div>div>div:nth-child(2)>div>div>div>div:nth-child(2)>div>div>div"
          );
          if (name) {
            posterName = name.innerText || posterName;
          }
        }
        downloadResource({
          url,
          username: posterName,
          datetime: (0, import_dayjs6.default)(postTime),
          id: getMediaName(url)
        });
      } else {
        openInNewTab(url);
      }
    } catch {
      const res = await getDataFromLocal();
      if (!res) {
        if (!document.querySelector("div[role=dialog]")) {
          getDataFromScripts();
        } else {
          alert("profile reel get media failed!");
        }
      }
    }
  }
  handleVideo(dialogNode) {
    const { setting_enable_video_controls } = storageCache.settings;
    if (!setting_enable_video_controls) return;
    const videos = (dialogNode || document).querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const videoPlayerMaskDiv = videos[i].closest('[tabindex="-1"]')?.querySelector('div[role="group"]');
      if (videoPlayerMaskDiv instanceof HTMLDivElement) {
        handleVideoMaskClip(videoPlayerMaskDiv, videos[i], { keepPlayingOnTap: true });
      }
    }
  }
};

// src/content/profile.ts
async function profileOnClicked(target) {
  const { user_profile_pic_url } = await chrome.storage.local.get(["user_profile_pic_url"]);
  const data = new Map(user_profile_pic_url || []);
  const arr = window.location.pathname.split("/").filter((e) => e);
  const username = arr.length === 1 ? arr[0] : document.querySelector("main header h2")?.textContent;
  const url = data.get(username) || document.querySelector("header img")?.getAttribute("src");
  if (typeof url === "string") {
    if (target.className.includes("download-btn")) {
      downloadResource({
        url,
        id: username
      });
    } else {
      openInNewTab(url);
    }
  }
}
var ProfilePageHandler = class {
  match(url, pathnameList) {
    return pathnameList.length === 1 || pathnameList.length === 2 && ["tagged", "reels"].includes(pathnameList[1]);
  }
  process(iconColor) {
    const profileHeader = document.querySelector("section>main>div>header>section:nth-child(2)");
    if (profileHeader && profileHeader.getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
      const profileBtn = profileHeader.querySelector("svg circle");
      if (profileBtn) {
        addCustomBtn(profileBtn.parentNode?.parentNode?.parentNode, iconColor);
      }
    }
    const pathnameList = window.location.pathname.split("/").filter((e) => e);
    const postsRows = document.querySelector("header")?.parentElement?.lastElementChild?.querySelectorAll(`:scope>div>div>div>div ${pathnameList.length === 1 ? ">div" : ""}`);
    postsRows?.forEach((row) => {
      row.childNodes.forEach((item) => {
        if (item instanceof HTMLDivElement && item.getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
          const videoSvg = item.querySelector(`path[d="${VIDEO_SVG_PATH}"]`);
          if (videoSvg || pathnameList.includes("reels")) {
            addVideoDownloadCoverBtn(item);
          }
        }
      });
    });
  }
  async onCustomButtonClick(target) {
    if (document.querySelector("section>main>div>header>section:nth-child(2)")?.contains(target)) {
      return profileOnClicked(target);
    }
    return postOnClicked(target);
  }
};

// src/content/homefeed.ts
var FeedPageHandler = class {
  match(url, pathnameList) {
    const isFeedPage = pathnameList.length === 2 && pathnameList[1] === "feed";
    return url.pathname === "/" || isFeedPage;
  }
  process(iconColor) {
    this.handleVideo();
    const articleList = document.querySelectorAll("article");
    for (let i = 0; i < articleList.length; i++) {
      const tagNode = articleList[i].querySelector(tagIconSelector);
      if (tagNode) {
        articleList[i].querySelectorAll("img").forEach((img) => {
          const emptyNode = img.parentElement?.nextElementSibling;
          if (emptyNode instanceof HTMLDivElement && emptyNode.childNodes.length === 0) {
            emptyNode.style.pointerEvents = "none";
          }
        });
      } else {
        articleList[i].querySelectorAll(":scope img").forEach((img) => {
          img.style.zIndex = "999";
        });
      }
      const likeBtn = articleList[i].querySelector(likeIconSelector);
      if (likeBtn && articleList[i].getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
        addCustomBtn(likeBtn.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode?.parentNode, iconColor);
      }
    }
  }
  async onCustomButtonClick(target) {
    return postOnClicked(target);
  }
  handleVideo() {
    const { setting_enable_video_controls } = storageCache.settings;
    if (!setting_enable_video_controls) return;
    const videos = document.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const videoPlayerMaskDiv = videos[i].closest('[data-visualcompletion="ignore-late-mutation"]')?.querySelector('div[role="group"]');
      if (videoPlayerMaskDiv instanceof HTMLDivElement) {
        handleVideoMaskClip(videoPlayerMaskDiv, videos[i], { keepPlayingOnTap: true });
      }
    }
  }
};

// src/content/threads/post.ts
var import_dayjs7 = __toESM(require_dayjs_min(), 1);
function findFeedDataEdges(obj) {
  if (obj) {
    if (Array.isArray(obj.edges)) {
      return obj.edges;
    }
    if (Array.isArray(obj.relatedPosts?.threads)) {
      return obj.relatedPosts.threads;
    }
  }
  for (const key in obj) {
    if (typeof obj[key] === "object") {
      const result = findFeedDataEdges(obj[key]);
      if (result) {
        return result;
      }
    } else if (Array.isArray(obj[key])) {
      for (const item of obj[key]) {
        const result = findFeedDataEdges(item);
        if (result) {
          return result;
        }
      }
    }
  }
  return null;
}
function handleMedia(post, action) {
  const { giphy_media_info, carousel_media, image_versions2, video_versions, text_post_app_info } = post;
  const final = (obj) => {
    if (action === "download") {
      downloadResource({ ...obj, type: "THRD" /* Threads */ });
    } else {
      openInNewTab(obj.url);
    }
  };
  if (giphy_media_info?.first_party_cdn_proxied_images?.fixed_height?.webp) {
    const url = giphy_media_info?.first_party_cdn_proxied_images?.fixed_height?.webp;
    final({
      url,
      username: post.user.username,
      datetime: import_dayjs7.default.unix(post.taken_at),
      id: getMediaName(url)
    });
  }
  if (Array.isArray(carousel_media) && carousel_media.length > 0) {
    carousel_media.forEach((item) => {
      const url = getHighestResolutionVideoUrl(item) ?? getHighestResolutionImageUrl(item);
      if (!url) return;
      final({
        url,
        username: post.user.username,
        datetime: import_dayjs7.default.unix(post.taken_at),
        id: getMediaName(url)
      });
    });
  } else {
    const url = getHighestResolutionVideoUrl(post) ?? getHighestResolutionImageUrl(post);
    if (url) {
      final({
        url,
        username: post.user.username,
        datetime: import_dayjs7.default.unix(post.taken_at),
        id: getMediaName(url)
      });
    } else {
      const data = text_post_app_info?.linked_inline_media;
      if (data && Array.isArray(data.video_versions)) {
        const url2 = getHighestResolutionVideoUrl(data);
        if (!url2) return;
        final({
          url: url2,
          username: post.user.username,
          datetime: import_dayjs7.default.unix(post.taken_at),
          id: getMediaName(url2)
        });
      } else if (data && Array.isArray(data.carousel_media)) {
        data.carousel_media.forEach((item) => {
          const url2 = getHighestResolutionVideoUrl(item) ?? getHighestResolutionImageUrl(item);
          if (!url2) return;
          final({
            url: url2,
            username: post.user.username,
            datetime: import_dayjs7.default.unix(post.taken_at),
            id: getMediaName(url2)
          });
        });
      }
    }
  }
}
async function handleThreadsPost(container, action) {
  const postCode = [...container.querySelectorAll("a")].find((i) => /\w+\/post\/\w+/.test(i.href))?.href.split("/post/")[1];
  const { threads } = await chrome.storage.local.get(["threads"]);
  const data = new Map(threads || []);
  const thread = data.get(postCode);
  if (thread) {
    handleMedia(thread.post || thread, action);
    return;
  } else {
    for (const script of window.document.scripts) {
      try {
        const innerHTML = script.innerHTML;
        const data2 = JSON.parse(innerHTML);
        if (innerHTML.includes("thread_items")) {
          const arr = findFeedDataEdges(data2);
          if (Array.isArray(arr)) {
            const data3 = arr.map(
              (i) => i.node?.text_post_app_thread?.thread_items || i.node?.thread_items || i.node?.thread?.thread_items || i.text_post_app_thread?.thread_items || i.thread_items
            ).flat().find((i) => i?.post.code === postCode);
            if (data3) {
              const { post } = data3;
              handleMedia(post, action);
              return;
            }
          }
        }
      } catch {
      }
    }
  }
}

// src/content/threads/button.ts
function findContainerNode(target) {
  let node = target.parentElement;
  while (node && node.getAttribute("data-pressable-container") !== "true") {
    node = node.parentElement;
  }
  return node;
}
function handleThreadsButton(target) {
  const action = target.className.includes("download-btn") ? "download" : "open";
  const container = findContainerNode(target);
  if (container instanceof HTMLDivElement) {
    handleThreadsPost(container, action);
  }
}

// src/content/threads/index.ts
var LIKE_BUTTON = "M16.5 2c-1.666 0-3.278.707-4.5 1.937C10.778 2.707 9.166 2 7.5 2c-4.122 0-7 3.084-7 7.5 0 4.628 4.345 9.962 10.811 13.272a1.507 1.507 0 0 0 1.378 0C19.155 19.462 23.5 14.128 23.5 9.5c0-4.416-2.878-7.5-7-7.5zM12 20.876c-5.692-2.98-9.5-7.53-9.5-11.376 0-3.341 1.963-5.5 5-5.5 2 0 3.75 1.75 4.5 3.5.75-1.75 2.5-3.5 4.5-3.5 3.038 0 5 2.159 5 5.5 0 3.847-3.808 8.396-9.5 11.376z";
function handleList(list) {
  const iconColor = window.getComputedStyle(document.body).backgroundColor === "rgb(0, 0, 0)" ? "white" : "black";
  list.forEach((n) => {
    const node = n.firstElementChild?.firstElementChild;
    if (!node) return;
    if (node.querySelector("picture") || node.querySelector("video")) {
      const likeBtn = node.querySelector(`path[d="${LIKE_BUTTON}"]`);
      const btnContainer = likeBtn?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement;
      if (btnContainer && btnContainer.getElementsByClassName(CLASS_CUSTOM_BUTTON).length === 0) {
        addCustomBtn(btnContainer, iconColor);
      }
    }
  });
}
function handleThreads() {
  const pathname = window.location.pathname;
  const pathnameList = pathname.split("/").filter((e) => e);
  const isPostDetailPage = pathnameList.length === 3 && pathnameList[1] === "post";
  if (pathname === "/") {
    const notLoginNode = document.querySelector('div[data-nosnippet="true"]>div>div');
    if (notLoginNode) {
      handleList(notLoginNode.querySelectorAll('div[data-pagelet^="threads_logged_out_feed_"]'));
    } else {
      const layoutDiv = document.querySelector('div[id="barcelona-page-layout"]');
      const headerDiv = layoutDiv?.querySelector('div[id="barcelona-header"]');
      const wrapper = headerDiv?.parentElement?.parentElement?.nextElementSibling?.querySelector(
        'div[data-visualcompletion="ignore"][data-thumb="1"]'
      )?.parentElement?.firstElementChild;
      if (wrapper) {
        handleList(wrapper.querySelectorAll('div[data-pagelet^="threads_feed_"]'));
      }
    }
  } else if (pathname === "/search") {
    const wrapperNode = document.querySelector('div[data-thumb="1"][data-visualcompletion="ignore"]')?.parentElement?.firstElementChild;
    if (wrapperNode) {
      handleList(wrapperNode.querySelectorAll('div[data-pagelet^="threads_search_results_"]'));
    }
  } else if (isPostDetailPage) {
    const layout = document.querySelectorAll("#barcelona-page-layout");
    let wrapper;
    for (const item of layout) {
      if (item.parentElement?.hidden) {
      } else {
        wrapper = item;
        break;
      }
    }
    if (wrapper) {
      handleList(wrapper.querySelectorAll('div[data-pagelet^="threads_post_page_"]'));
    }
  } else if (pathname.startsWith("/@")) {
    const layout = document.querySelectorAll("#barcelona-page-layout");
    let wrapper;
    for (const item of layout) {
      if (item.parentElement?.hidden) {
      } else {
        wrapper = item;
        break;
      }
    }
    if (wrapper) {
      handleList(wrapper.querySelectorAll('div[data-pagelet^="threads_profile_posts_timeline_"]'));
    }
  }
}
var ThreadsPageHandler = class {
  match(url) {
    return url.origin === "https://www.threads.com";
  }
  process(iconColor) {
    if (storageCache.settings.setting_enable_threads) {
      handleThreads();
    }
  }
  async onCustomButtonClick(target) {
    return handleThreadsButton(target);
  }
};

// src/content/handlers.ts
var registeredHandlers = [
  new ThreadsPageHandler(),
  new PostPageHandler(),
  new FeedPageHandler(),
  new StoriesPageHandler(),
  new ReelsPageHandler(),
  new ReelPageHandler(),
  new ProfilePageHandler()
];

// src/content/index.ts
var activeHandler = null;
function shouldDoNothing() {
  if (window.location.host === "www.threads.com" && !storageCache.settings.setting_enable_threads) {
    return true;
  }
  const pathnameList = window.location.pathname.split("/").filter((e) => e);
  if (pathnameList.length === 3 && pathnameList[0] === "p" && pathnameList[2] === "comments") {
    return true;
  }
  return document.hidden;
}
async function init() {
  await initStorageCache();
  setInterval(() => {
    if (shouldDoNothing()) return;
    requestIdleCallback(processPage);
  }, 2 * 1e3);
  document.body.addEventListener("click", handleGlobalClick);
}
function processPage() {
  const url = new URL(window.location.href);
  const pathnameList = url.pathname.split("/").filter((e) => e);
  const cs = document.documentElement.style.colorScheme || getComputedStyle(document.documentElement).colorScheme;
  const isDark = cs === "dark" ? true : cs === "light" ? false : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const iconColor = isDark ? "white" : "black";
  activeHandler = null;
  for (const handler of registeredHandlers) {
    if (handler.match(url, pathnameList)) {
      activeHandler = handler;
      handler.process(iconColor);
      break;
    }
  }
}
function handleGlobalClick(e) {
  if (e.target instanceof Element) {
    const btn = e.target.closest(`.${CLASS_CUSTOM_BUTTON}`);
    if (btn && btn instanceof HTMLAnchorElement) {
      e.preventDefault();
      if (btn.getAttribute("data-video-cover-download") == "true") {
        handleVideoCoverDownloadBtn(btn.parentElement);
        return;
      }
      if (activeHandler && activeHandler.onCustomButtonClick) {
        activeHandler.onCustomButtonClick(btn).catch(console.error);
      }
    }
  }
}
init();
