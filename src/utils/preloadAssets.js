// src/utils/preloadAssets.js
export const preloadImage = (src) =>
  new Promise((resolve) => {
    if (!src) return resolve(src);
    const img = new Image();
    img.src = src;
    if (img.complete) return resolve(src);
    img.onload = () => resolve(src);
    img.onerror = () => resolve(src); // resolve on error so app continues
  });

export const preloadVideo = (src) =>
  new Promise((resolve) => {
    if (!src) return resolve(src);
    try {
      const v = document.createElement("video");
      v.preload = "metadata";
      v.src = src;
      // Some browsers make loadedmetadata fire quickly — catch both
      const onLoaded = () => {
        cleanup();
        resolve(src);
      };
      const onErr = () => {
        cleanup();
        resolve(src);
      };
      const cleanup = () => {
        v.removeEventListener("loadedmetadata", onLoaded);
        v.removeEventListener("error", onErr);
      };
      v.addEventListener("loadedmetadata", onLoaded);
      v.addEventListener("error", onErr);
      // start load
      v.load();
      // fallback timeout: if nothing fires, resolve after 3s
      setTimeout(() => {
        cleanup();
        resolve(src);
      }, 3000);
    } catch  {
      resolve(src);
    }
  });

export const preloadAssets = (assets = []) => {
  const jobs = assets.map((a) => {
    if (!a) return Promise.resolve(a);
    const str = String(a).toLowerCase();
    if (str.endsWith(".mp4") || str.endsWith(".webm")) return preloadVideo(a);
    return preloadImage(a);
  });
  return Promise.allSettled(jobs);
};
