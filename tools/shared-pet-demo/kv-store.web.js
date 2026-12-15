// web-only stand-in for expo-sqlite/kv-store, used for the portfolio demo build.
// expo-sqlite on web needs COOP/COEP headers that GitHub Pages can't send, so the
// demo keeps the same sync API on top of localStorage. keys are prefixed so the
// demo never touches the portfolio page's own saved state (same origin).
import { Alert } from "react-native";

const PREFIX = "beta-demo:";

function keys() {
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) out.push(k);
    }
  } catch {}
  return out;
}

const Storage = {
  getItemSync(key) {
    try { return localStorage.getItem(PREFIX + key); } catch { return null; }
  },
  setItemSync(key, value) {
    try { localStorage.setItem(PREFIX + key, value); } catch {}
  },
  removeItemSync(key) {
    try { localStorage.removeItem(PREFIX + key); } catch {}
  },
  clearSync() {
    keys().forEach((k) => { try { localStorage.removeItem(k); } catch {} });
  },
  async getItem(key) { return Storage.getItemSync(key); },
  async setItem(key, value) { Storage.setItemSync(key, value); },
  async removeItem(key) { Storage.removeItemSync(key); },
  async clear() { Storage.clearSync(); },
};

// react-native-web's Alert.alert is a no-op, so "Leave group" would do nothing.
// use the browser's confirm dialog for two-button alerts instead.
Alert.alert = (title, message, buttons) => {
  const list = buttons || [];
  const cancel = list.find((b) => b.style === "cancel");
  const action = list.find((b) => b !== cancel);
  const text = [title, message].filter(Boolean).join("\n\n");
  if (!action) { window.alert(text); cancel?.onPress?.(); return; }
  if (window.confirm(text)) action.onPress?.();
  else cancel?.onPress?.();
};

export default Storage;
