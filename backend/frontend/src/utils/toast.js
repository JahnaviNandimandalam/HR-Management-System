export function showToast(message, type = "info", timeout = 3000) {
  try {
    const id = `toast-${Date.now()}`;
    const el = document.createElement("div");
    el.id = id;
    el.className = `fixed right-6 top-6 z-[99999] max-w-xs rounded-lg px-4 py-3 text-sm shadow-lg transition-opacity duration-300`;
    el.style.opacity = "0";
    if (type === "success") {
      el.style.background = "linear-gradient(90deg,#10b981,#059669)";
      el.style.color = "white";
    } else if (type === "error") {
      el.style.background = "linear-gradient(90deg,#ef4444,#b91c1c)";
      el.style.color = "white";
    } else {
      el.style.background = "rgba(0,0,0,0.8)";
      el.style.color = "white";
    }
    el.textContent = message;
    document.body.appendChild(el);
    // fade in
    requestAnimationFrame(() => {
      el.style.opacity = "1";
    });
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 300);
    }, timeout);
  } catch (e) {
    console.log("Toast error", e);
  }
}

export default showToast;
