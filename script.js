const introBubble = document.getElementById("intro-bubble");
const bubbleClose = introBubble?.querySelector(".bubble-close");

if (bubbleClose) {
  bubbleClose.addEventListener("click", () => {
    introBubble?.classList.add("is-hidden");
    setTimeout(() => {
      introBubble?.remove();
    }, 280);
  });
}

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");
    if (!hash || !hash.startsWith("#")) return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
