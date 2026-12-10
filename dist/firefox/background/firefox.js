import {
  CONFIG_LIST,
  DEFAULT_DATETIME_FORMAT,
  DEFAULT_FILENAME_FORMAT,
  MESSAGE_OPEN_URL,
  MESSAGE_ZIP_DOWNLOAD
} from "../chunk-AMDGH5JO.js";
import "../chunk-TRTQSARU.js";

// src/background/fn.ts
function limitMapSize(map, maxSize = 200) {
  while (map.size > maxSize) {
    const firstKey = map.keys().next().value;
    map.delete(firstKey);
  }
}
async function saveHighlights(jsonData) {
  if (Array.isArray(jsonData.data?.xdt_api__v1__feed__reels_media__connection?.edges)) {
    const data = jsonData.data.xdt_api__v1__feed__reels_media__connection.edges.map((i) => i.node);
    const { highlights_data } = await chrome.storage.local.get(["highlights_data"]);
    const newMap = new Map(highlights_data);
    data.forEach((i) => {
      newMap.delete(i.id);
      newMap.set(i.id, i);
    });
    limitMapSize(newMap, 200);
    await chrome.storage.local.set({ highlights_data: [...newMap] });
    saveStoriesToLocal(data);
  }
}
async function saveReels(jsonData) {
  if (Array.isArray(jsonData.data?.xdt_api__v1__clips__home__connection_v2?.edges)) {
    const data = jsonData.data.xdt_api__v1__clips__home__connection_v2.edges.map((i) => i.node.media);
    const { reels_edges_data } = await chrome.storage.local.get(["reels_edges_data"]);
    const newMap = new Map(reels_edges_data);
    data.forEach((i) => {
      newMap.delete(i.code);
      newMap.set(i.code, i);
    });
    limitMapSize(newMap, 200);
    await chrome.storage.local.set({ reels_edges_data: [...newMap] });
  }
}
async function saveProfileReel(jsonData) {
  if (Array.isArray(jsonData.data?.xdt_api__v1__clips__user__connection_v2?.edges)) {
    const data = jsonData.data.xdt_api__v1__clips__user__connection_v2.edges.map((i) => i.node.media);
    const { profile_reels_edges_data } = await chrome.storage.local.get(["profile_reels_edges_data"]);
    const newMap = new Map(profile_reels_edges_data);
    data.forEach((i) => {
      newMap.delete(i.code);
      newMap.set(i.code, i);
    });
    limitMapSize(newMap, 200);
    await chrome.storage.local.set({ profile_reels_edges_data: [...newMap] });
  }
}
async function saveStories(jsonData) {
  if (Array.isArray(jsonData.data?.xdt_api__v1__feed__reels_media?.reels_media)) {
    const data = jsonData.data.xdt_api__v1__feed__reels_media.reels_media;
    saveStoriesToLocal(data);
  }
}
async function saveStoriesToLocal(data) {
  const { stories_reels_media } = await chrome.storage.local.get(["stories_reels_media"]);
  const newMap = new Map(stories_reels_media);
  data.forEach((i) => {
    newMap.delete(i.id);
    newMap.set(i.id, i);
  });
  limitMapSize(newMap, 200);
  await chrome.storage.local.set({ stories_reels_media: [...newMap] });
}
function findValueByKey(obj, key) {
  for (const property in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, property)) {
      if (property === key) {
        return obj[property];
      } else if (typeof obj[property] === "object") {
        const result = findValueByKey(obj[property], key);
        if (result !== void 0) {
          return result;
        }
      }
    }
  }
}

// src/background/firefox.ts
browser.runtime.onInstalled.addListener(async () => {
  const result = await browser.storage.sync.get(CONFIG_LIST);
  const defaults = {
    setting_format_filename: DEFAULT_FILENAME_FORMAT,
    setting_format_datetime: DEFAULT_DATETIME_FORMAT
  };
  const updates = {};
  CONFIG_LIST.forEach((i) => {
    if (result[i] === void 0) {
      updates[i] = defaults[i] ?? true;
    }
  });
  if (Object.keys(updates).length > 0) {
    await browser.storage.sync.set(updates);
  }
  if (!await browser.permissions.contains({
    origins: ["https://www.instagram.com/*", "https://www.threads.com/*"]
  })) {
    await browser.runtime.openOptionsPage();
  }
});
browser.runtime.onStartup.addListener(() => {
  browser.storage.local.set({ stories_user_ids: [], id_to_username_map: [] });
});
async function listenInstagram(details, jsonData) {
  switch (details.url) {
    case "https://www.instagram.com/api/graphql":
      saveHighlights(jsonData);
      saveStories(jsonData);
      break;
    case "https://www.instagram.com/graphql/query":
      saveHighlights(jsonData);
      saveReels(jsonData);
      saveStories(jsonData);
      saveProfileReel(jsonData);
      break;
    default:
      if (details.url.startsWith("https://www.instagram.com/api/v1/feed/reels_media/?reel_ids=")) {
        const { reels, reels_media } = await browser.storage.local.get(["reels", "reels_media"]);
        const newArr = (reels_media || []).filter(
          (i) => !jsonData.reels_media.find((j) => j.id === i.id)
        );
        await browser.storage.local.set({
          reels: Object.assign({}, reels, jsonData.reels),
          reels_media: [...newArr, ...jsonData.reels_media]
        });
      }
      break;
  }
}
async function listenThreads(details, jsonData) {
  async function addThreads(data) {
    const { threads } = await browser.storage.local.get(["threads"]);
    const newMap = new Map(threads);
    for (const item of data) {
      if (!item) continue;
      const code = item.post?.code || item.code;
      if (code) {
        newMap.delete(code);
        newMap.set(code, item);
      }
    }
    limitMapSize(newMap, 200);
    await browser.storage.local.set({ threads: Array.from(newMap) });
  }
  if (details.url === "https://www.threads.com/graphql/query") {
    if (Array.isArray(jsonData.data?.feedData?.edges)) {
      const data = jsonData.data.feedData.edges.map((i) => i.node?.text_post_app_thread?.thread_items || i.node?.thread_items || i.text_post_app_thread?.thread_items).flat();
      await addThreads(data);
    } else if (Array.isArray(jsonData.data?.mediaData?.edges)) {
      const data = jsonData.data.mediaData.edges.map((i) => i.node.thread_items).flat();
      await addThreads(data);
    } else if (Array.isArray(jsonData.data?.data?.edges)) {
      const data = jsonData.data.data.edges.map((i) => i.node.thread_items).flat();
      await addThreads(data);
    } else if (typeof jsonData.data?.replyPost === "object") {
      await addThreads([jsonData.data.replyPost]);
    } else if (Array.isArray(jsonData.data?.searchResults?.edges)) {
      const data = jsonData.data.searchResults.edges.map((i) => i.node.thread.thread_items).flat();
      await addThreads(data);
    } else if (Array.isArray(jsonData.data?.results?.edges)) {
      const data = jsonData.data.results.edges.map((i) => i.node.thread_items).flat();
      await addThreads(data);
    } else if (typeof jsonData.data?.data === "object") {
      const data = jsonData.data.data;
      await addThreads([data]);
    }
  }
  if (details.url === "https://www.threads.com/ajax/route-definition/") {
    const result = findValueByKey(jsonData, "searchResults");
    if (result && Array.isArray(result.edges)) {
      await addThreads(result.edges.map((i) => i.node.thread.thread_items).flat());
    }
  }
}
function listener(details) {
  const filter = browser.webRequest.filterResponseData(details.requestId);
  const decoder = new TextDecoder("utf-8");
  const encoder = new TextEncoder();
  let data = [];
  filter.ondata = (event) => {
    data.push(event.data);
  };
  const cleanUp = () => {
    data = [];
    try {
      filter.close();
    } catch (e) {
    }
  };
  filter.onerror = cleanUp;
  filter.onstop = async () => {
    let str = "";
    if (data.length === 1) {
      str = decoder.decode(data[0]);
    } else {
      for (let i = 0; i < data.length; i++) {
        const stream = i !== data.length - 1;
        str += decoder.decode(data[i], { stream });
      }
    }
    data = [];
    try {
      const jsonData = JSON.parse(str);
      listenInstagram(details, jsonData);
      listenThreads(details, jsonData);
    } catch {
      try {
        if (details.url === "https://www.instagram.com/ajax/bulk-route-definitions/") {
          const {
            payload: { payloads }
          } = JSON.parse(str.split(/\s*for\s+\(;;\);\s*/)[1]);
          const {
            stories_user_ids,
            id_to_username_map
          } = await browser.storage.local.get(["stories_user_ids", "id_to_username_map"]);
          const nameToId = new Map(stories_user_ids);
          const idToName = new Map(id_to_username_map);
          for (const [key, value] of Object.entries(payloads)) {
            if (key.startsWith("/stories/")) {
              const { rootView } = value.result.exports;
              nameToId.set(key.split("/")[2], rootView.props.user_id);
              idToName.set(rootView.props.user_id, key.split("/")[2]);
            }
          }
          browser.storage.local.set({
            stories_user_ids: Array.from(nameToId),
            id_to_username_map: Array.from(idToName)
          });
        }
        if (details.url === "https://www.threads.com/ajax/route-definition/" && str.includes("searchResults")) {
          str.split(/\s*for\s+\(;;\);\s*/).filter((_) => _).map((i) => listenThreads(details, JSON.parse(i)));
        }
      } catch {
      }
    } finally {
      try {
        filter.write(encoder.encode(str));
      } catch (e) {
      }
      try {
        filter.close();
      } catch (e) {
      }
    }
  };
}
browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    try {
      const { method, url } = details;
      const { pathname } = new URL(url);
      if (method === "GET" && pathname.startsWith("/api/v1/feed/user/") && pathname.endsWith("/username/")) {
        listener(details);
      }
      if (method === "GET" && url.startsWith("https://www.instagram.com/api/v1/feed/reels_media/?reel_ids=")) {
        listener(details);
      }
      if (method === "POST" && url === "https://www.instagram.com/api/graphql") {
        listener(details);
      }
      if (method === "POST" && url === "https://www.instagram.com/graphql/query") {
        listener(details);
      }
      if (method === "POST" && url === "https://www.instagram.com/ajax/bulk-route-definitions/") {
        listener(details);
      }
      if (method === "POST" && url === "https://www.threads.com/graphql/query") {
        listener(details);
      }
      if (method === "POST" && url === "https://www.threads.com/ajax/route-definition/") {
        listener(details);
      }
    } catch {
    }
  },
  { urls: ["https://www.instagram.com/*", "https://www.threads.com/*"] },
  ["blocking"]
);
browser.runtime.onMessage.addListener(async (message, sender) => {
  console.log(message, sender);
  const { type, data } = message;
  switch (type) {
    case MESSAGE_OPEN_URL:
      await browser.tabs.create({ url: data, index: sender.tab.index + 1 });
      break;
    case MESSAGE_ZIP_DOWNLOAD:
      const { BlobReader, BlobWriter, TextReader, ZipWriter } = await import("../zip-MH5FG622.js");
      const zipFileWriter = new BlobWriter();
      const zipWriter = new ZipWriter(zipFileWriter);
      for (const item of data.blobList) {
        const { filename, content } = item;
        if (filename === "caption.txt") {
          await zipWriter.add(filename, new TextReader(content), {
            useWebWorkers: false
          });
          continue;
        }
        let extension = content.type.split("/").pop() || "jpg";
        const { setting_format_replace_jpeg_with_jpg } = await browser.storage.sync.get(["setting_format_replace_jpeg_with_jpg"]);
        if (setting_format_replace_jpeg_with_jpg) {
          extension = extension.replace("jpeg", "jpg");
        }
        await zipWriter.add(filename + "." + extension, new BlobReader(content), {
          useWebWorkers: false
        });
      }
      const zipContent = await zipWriter.close();
      const blobUrl = URL.createObjectURL(zipContent);
      downloadZip(blobUrl, data.zipFileName + ".zip");
      break;
  }
});
function downloadZip(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
