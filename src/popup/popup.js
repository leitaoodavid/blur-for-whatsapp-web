/* Blur for WhatsApp Web - Popup JS */

import '../shared/browserCompat.js';
import { SETTINGS_IDENTIFIER } from '../shared/constants.js';

document.addEventListener('change', (event) => {
  if (event.target.type === 'checkbox') {
    saveSettings.call(event.target);
  }
});

function saveSettings() {
  const id = this.dataset.style;
  const checked = this.checked;

  if (id === "on") {
    updateVisualState(checked);
  }

  browser.storage.sync.get([SETTINGS_IDENTIFIER]).then((result) => {
    if (!result.hasOwnProperty(SETTINGS_IDENTIFIER)) {
      browser.runtime.reload();
      return;
    }
    
    if (id === "on") {
      result.settings.on = checked;
    } else {
      result.settings.styles[id] = checked;
    }
    
    browser.storage.sync.set(result);
  });
}

function updateVisualState(extensionOn) {
  if (extensionOn) {
    document.body.classList.remove('extension-disabled');
  } else {
    document.body.classList.add('extension-disabled');
  }
}

browser.storage.sync.get([SETTINGS_IDENTIFIER]).then((result) => {
  if (result.hasOwnProperty(SETTINGS_IDENTIFIER)) {
    let settings = result.settings;
    
    document.getElementById('on').checked = settings.on;
    
    updateVisualState(settings.on);
    
    Object.keys(settings.styles).forEach((styleKey) => {
      let element = document.getElementById(styleKey);
      if (element) {
        element.checked = settings.styles[styleKey];
      }
    });
  }
});

