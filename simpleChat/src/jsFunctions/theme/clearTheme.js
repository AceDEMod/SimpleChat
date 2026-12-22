import { DEFAULT_THEME } from "./getTheme.js";

export function clearTheme() {
  localStorage.removeItem("chat-theme");

  const root = document.documentElement;
  root.style.setProperty("--my-msg-bg", DEFAULT_THEME.myMsg);
  root.style.setProperty("--other-msg-bg", DEFAULT_THEME.otherMsg);
  root.style.setProperty("--chat-bg", DEFAULT_THEME.chatBg);
}