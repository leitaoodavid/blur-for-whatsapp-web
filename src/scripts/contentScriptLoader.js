/* Content Script Loader - Manifest V3 ES Module Support */
(async () => {
  try {
    const src = chrome.runtime.getURL('scripts/contentScript.js');
    await import(src);
  } catch (error) {
    console.error('Blur for WhatsApp Web: Failed to load content script module:', error);
  }
})();
