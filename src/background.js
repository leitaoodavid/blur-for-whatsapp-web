/* Blur for WhatsApp Web */
/* Copyright (c) 2026 David Leitão Miranda */
/* Copyright (c) 2018-2024 Lukas Lenhardt - lukaslen.com */
/* Released under the MIT license */

import './shared/browserCompat.js';
import { SETTINGS_IDENTIFIER, DEFAULT_SETTINGS, REQUIRED_PERMISSIONS } from './shared/constants.js';

browser.runtime.onInstalled.addListener(() => {
  browser.permissions.contains(REQUIRED_PERMISSIONS).then((hasPermissions) => {
    if (hasPermissions) return;
    browser.permissions.request(REQUIRED_PERMISSIONS);
  });

  browser.storage.sync.get([SETTINGS_IDENTIFIER]).then((result) => {
    if (result.hasOwnProperty(SETTINGS_IDENTIFIER)) {
      const defaultKeys = Object.keys(DEFAULT_SETTINGS.settings).sort();
      const currentKeys = Object.keys(result.settings).sort();
      if(JSON.stringify(defaultKeys) === JSON.stringify(currentKeys)) {
        syncIcon();
        return;
      }
    }
    browser.storage.sync.set(DEFAULT_SETTINGS).then(() => syncIcon());
  });
});

function updateIcon(isActive) {
  const iconSuffix = isActive ? '-blocked' : '';
  
  browser.action.setIcon({
    path: {
      "16": `images/icon16${iconSuffix}.png`,
      "24": `images/icon24${iconSuffix}.png`, 
      "32": `images/icon32${iconSuffix}.png`,
      "48": `images/icon48${iconSuffix}.png`,
      "128": `images/icon128${iconSuffix}.png`
    }
  }).catch((error) => {
    console.error("Blur for WhatsApp Web: Failed to update icon:", error);
  });
}

function syncIcon() {
  browser.storage.sync.get([SETTINGS_IDENTIFIER]).then((result) => {
    if (result[SETTINGS_IDENTIFIER]) {
      updateIcon(result[SETTINGS_IDENTIFIER].on);
    }
  }).catch((error) => {
    console.error("Blur for WhatsApp Web: Failed to sync icon:", error);
  });
}

browser.runtime.onStartup.addListener(() => {
  syncIcon();
});

browser.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "sync" || !changes[SETTINGS_IDENTIFIER]) return;
  
  const newSettings = changes[SETTINGS_IDENTIFIER].newValue;
  if (newSettings) {
    updateIcon(newSettings.on);
  }
});

syncIcon();

browser.commands.onCommand.addListener((command) => {
  if (command === 'toggle-extension') {
    browser.storage.sync.get([SETTINGS_IDENTIFIER]).then((result) => {
      if (result[SETTINGS_IDENTIFIER]) {
        const currentSettings = result[SETTINGS_IDENTIFIER];
        const newOnState = !currentSettings.on;
        
        currentSettings.on = newOnState;
        browser.storage.sync.set({ [SETTINGS_IDENTIFIER]: currentSettings });
        
      }
    });
  }
});
