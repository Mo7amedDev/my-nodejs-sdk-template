export function initChatWidget(apiKey: string) {
  const el = document.createElement("div");
  el.style.position = "fixed";
  el.style.bottom = "10px";
  el.style.right = "10px";
  el.style.padding = "12px";
  el.style.background = "#333";
  el.style.color = "white";
  el.style.borderRadius = "8px";
  el.innerHTML = `Chatbot connected ✅<br>API Key: ${apiKey}`;
  document.body.appendChild(el);
}
