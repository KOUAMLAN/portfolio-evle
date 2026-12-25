export const MESSAGE_SENT_PATH = "/message-envoye/";
const STORAGE_KEY = "evle-message-sent";

export type MessageSentRecord = {
  email?: string;
  phone?: string;
  kind: "devis" | "diagnostic" | "appel";
  at: number;
};

export function rememberSuccessfulSend(record: Omit<MessageSentRecord, "at">) {
  const payload: MessageSentRecord = { ...record, at: Date.now() };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Private mode can block storage; the confirmation page still opens.
  }
}

export function readSuccessfulSend(): MessageSentRecord | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as MessageSentRecord;
    if (!data || typeof data !== "object" || !data.kind) return null;
    return data;
  } catch {
    return null;
  }
}

export function goToConfirmation() {
  const current = window.location.pathname.replace(/\/index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "") || "/";
  if (current !== "/message-envoye") {
    window.history.pushState({}, "", MESSAGE_SENT_PATH);
  }
  window.scrollTo(0, 0);
  window.dispatchEvent(new Event("evle-navigate"));
}
