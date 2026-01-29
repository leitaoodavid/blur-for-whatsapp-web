/* Blur for WhatsApp Web - Shared Constants */
export const SETTINGS_IDENTIFIER = "settings";
export const STYLE_IDENTIFIER = "pfwa";

export const REQUIRED_PERMISSIONS = { 
  origins: ["https://web.whatsapp.com/*"],
  permissions: ["storage"]
};

export const DEFAULT_SETTINGS = {
  settings: {
    on: true,
    currentPopupMessage: "",
    styles: {
      mediaPreview: true,
      messages: true,
      messagesPreview: true,
      name: false,
      profilePic: false,
      textInput: true
    },
    varStyles: {
      mdgBlur: "20px",
      mdpBlur: "20px",
      msBlur: "8px",
      mspBlur: "8px",
      nmBlur: "5px",
      ppSmBlur: "3px",
      ppBlur: "8px",
      ppLgBlur: "12px",
      wiBlur: "14px",
    },
    blurOnIdle: {
      isEnabled: false,
      idleTimeout: 15,
    }
  }
};

export const IDLE_EVENTS = ["pointermove", "pointerdown", "keydown"];