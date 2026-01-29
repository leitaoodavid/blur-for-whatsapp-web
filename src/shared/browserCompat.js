/* Blur for WhatsApp Web - Browser Compatibility */
export function ensureBrowserCompat() {
  if (typeof browser === "undefined") {
    globalThis.browser = chrome;
  }
}

ensureBrowserCompat();