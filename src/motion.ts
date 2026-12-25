function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToElement(target: Element) {
  target.scrollIntoView();
}

export function playSiteMotion() {
  if (typeof window === "undefined" || reduceMotion()) return;

  document.documentElement.classList.add("evle-motion");

  document.querySelectorAll("main section, main article").forEach((item) => {
    if (!(item instanceof HTMLElement) || item.dataset.motion === "1") return;
    if (item.id === "hero") return;
    item.dataset.motion = "1";
    item.style.opacity = "1";
    item.style.visibility = "visible";
  });

  document.querySelectorAll(".carte-realisation").forEach((card) => {
    if (!(card instanceof HTMLElement)) return;
    const photo = card.querySelector(".carte-realisation-photo img");
    if (photo instanceof HTMLElement && photo.dataset.motion !== "1") {
      photo.dataset.motion = "1";
      photo.style.opacity = "1";
      photo.style.clipPath = "none";
      photo.style.transform = "none";
    }
  });

  document.documentElement.dataset.motion = "ok";
}
