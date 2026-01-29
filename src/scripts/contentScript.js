/* Blur for WhatsApp Web */
/* Copyright (c) 2026 David Leitão Miranda */
/* Copyright (c) 2018-2024 Lukas Lenhardt - lukaslen.com */
/* Released under the MIT license */

import '../shared/browserCompat.js';
import { SETTINGS_IDENTIFIER, STYLE_IDENTIFIER, IDLE_EVENTS } from '../shared/constants.js';

try {
  window.addEventListener('error', (event) => {
    if (event.filename && (event.filename.includes('whatsapp') || event.filename.includes('wa'))) {
      console.debug('Blur for WhatsApp Web: WhatsApp internal error detected (ignoring):', event.message);
      return true;
    }
  }, true);

  function removeStyleById(id) {
    document.body.classList.remove(`${STYLE_IDENTIFIER}-${id}`);
  }

  function removeAllStyles() {
    if (!document.body) return;
    const classesToRemove = [...document.body.classList]
      .filter(className => className.startsWith(`${STYLE_IDENTIFIER}-`));
    
    classesToRemove.forEach(className => {
      document.body.classList.remove(className);
    });
    
    const el = document.getElementById('privacy-unified');
    if (el) {
      el.remove();
    }
  }

  function loadUnifiedCSS() {
    if (document.getElementById('privacy-unified')) return;

    const link = document.createElement('link');
    link.id = 'privacy-unified';
    link.className = STYLE_IDENTIFIER;
    link.href = browser.runtime.getURL('css/privacy.css');
    link.type = "text/css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }

  function addStyleById(id) {
    loadUnifiedCSS();
    
    if (document.body) {
      document.body.classList.add(`${STYLE_IDENTIFIER}-${id}`);
    }
  }

  function addVarStyle([varName, value]) {
    const kebabize = (str) => str.replace(/[A-Z]/g, (m, i) => (i ? '-' : '') + m.toLowerCase());
    
    const innerText = `
    body {
      --${kebabize(varName)}: ${value};
    }
    `

    let styleEl = document.getElementById(`pfwa-var-${varName}`);
    if (styleEl) {
      styleEl.innerText = innerText;
    } else {
      styleEl = document.createElement('style');
      styleEl.id = `pfwa-var-${varName}`;
      styleEl.className = "pfwa-variables";
      styleEl.innerText = innerText;
      if (document.head) {
        document.head.appendChild(styleEl);
      }
    }
  }

  function updateStyles(changes) {
    if (!browser.storage || !browser.storage.sync) return;

    browser.storage.sync.get([SETTINGS_IDENTIFIER]).then((result) => {
      if (result == null || !result[SETTINGS_IDENTIFIER] || !result[SETTINGS_IDENTIFIER].on) {
        removeAllStyles();
        
        if (timers?.timerObj) {
          removeTimer();
        }

        return;
      }
      
      const settings = result[SETTINGS_IDENTIFIER];
      
      if (settings.styles) {
        Object.keys(settings.styles).forEach((style) => {
          if (settings.styles[style]) {
            addStyleById(style);
          } else {
            removeStyleById(style);
          }
        });
      }

      if (settings.varStyles) {
        Object.entries(settings.varStyles).forEach((varStyle) => {
          addVarStyle(varStyle);
        });
      }
      
      setBlurOnIdle(changes, result);

    }).catch(err => {
      console.error("Blur for WhatsApp Web: Error updating styles:", err);
    });
  }

  browser.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && changes[SETTINGS_IDENTIFIER] != null) {
      updateStyles(changes);
    }
  });

  updateStyles();

  const timer = (opts) => {
    const options = opts || {};
    const idleCallback = options.idleCallback || function () { };
    const activeCallback = options.activeCallback || function () { };
    const idleTime = options.idleTime || 1000;
    const events = options.events || IDLE_EVENTS;
    let isActive = true;
    let isEnabled = true;
    let timeoutId;

    function addOrRemoveEvents(addOrRemove) {
      events.forEach((eventName) => {
        document[addOrRemove](eventName, triggerActive);
      });
    }

    function enable() {
      isEnabled = true;
      addOrRemoveEvents("addEventListener");
      triggerActive();
    }

    function triggerActive() {
      if (!isActive) {
        isActive = true;
        activeCallback();
      }
      clearTimeout(timeoutId);
      timeoutId = setTimeout(triggerIdle, idleTime);
    }
    
    function triggerIdle() {
      if (!isActive) return;
      isActive = false;
      idleCallback();
    }

    function disable() {
      isActive = true;
      isEnabled = false;
      clearTimeout(timeoutId);
      addOrRemoveEvents('removeEventListener');
    }

    return {
      isEnabled: () => isEnabled,
      enable: enable,
      disable: disable,
      triggerActive: triggerActive,
      triggerIdle: triggerIdle
    };
  }

  const timers = {};

  const blurBody = () => {
    if (!document.body) return;
    document.body.style.filter = "blur(var(--wi-blur)) grayscale(1)";
    document.body.style.transition = "filter .3s linear";
  }
  const unblurBody = () => {
    if (!document.body) return;
    document.body.style.filter = "";
  }

  const removeTimer = () => {
    if (timers.timerObj) {
      timers.timerObj.triggerActive();
      timers.timerObj.disable();
      delete timers.timerObj;
    }
  }

  function createTimer(timeout) {
    return timer({
      idleCallback: blurBody,
      activeCallback: unblurBody,
      idleTime: parseInt(timeout * 1000 || 15000),
    });
  }

  function shouldRecreateTimer(previousState, currentState, extensionWasOff) {
    const isEnabledChanged = previousState?.isEnabled !== currentState?.isEnabled;
    const isTimeoutChanged = previousState?.idleTimeout !== currentState?.idleTimeout;
    return currentState?.isEnabled && (isEnabledChanged || isTimeoutChanged || extensionWasOff);
  }

  const setBlurOnIdle = (changes, result) => {
    const previousState = changes?.[SETTINGS_IDENTIFIER]?.oldValue?.blurOnIdle;
    const currentState = changes?.[SETTINGS_IDENTIFIER]?.newValue?.blurOnIdle ?? result?.[SETTINGS_IDENTIFIER]?.blurOnIdle;
    const extensionWasOff = changes?.[SETTINGS_IDENTIFIER]?.oldValue?.on === false;
    
    if (timers?.timerObj) {
      removeTimer();
    }
    
    if (shouldRecreateTimer(previousState, currentState, extensionWasOff)) {
      const newTimer = createTimer(currentState?.idleTimeout);
      timers.timerObj = newTimer;
      timers.timerObj.enable();
    }
  }
} catch (e) {
  console.error("Blur for WhatsApp Web: Critical execution error:", e);
}


