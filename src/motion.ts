import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let started = false;
let lenisStarted = false;
let lenisRef: Lenis | null = null;

type ScrollWindow = Window & {
  evleScrollToElement?: (target: Element) => void;
};

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToElement(target: Element) {
  if (lenisRef) {
    lenisRef.scrollTo(target);
    return;
  }
  target.scrollIntoView();
}

function startLenis() {
  if (lenisStarted || reduceMotion()) return;
  try {
    lenisStarted = true;
    document.documentElement.style.scrollBehavior = "auto";
    const lenis = new Lenis({ autoRaf: false, lerp: 0.08 });
    lenisRef = lenis;
    (window as ScrollWindow).evleScrollToElement = scrollToElement;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } catch {
    lenisStarted = false;
    lenisRef = null;
  }
}

export function playSiteMotion() {
  if (typeof window === "undefined" || reduceMotion()) return;

  startLenis();

  const heroTitle = document.querySelector("#hero h1");
  if (heroTitle && !heroTitle.getAttribute("data-motion")) {
    heroTitle.setAttribute("data-motion", "1");
    gsap.from(heroTitle, { y: 28, duration: 0.65, ease: "power4.out" });
  }

  const heroImage = document.getElementById("lcp-hero");
  if (heroImage && !heroImage.getAttribute("data-motion")) {
    heroImage.setAttribute("data-motion", "1");
    gsap.fromTo(
      heroImage,
      { scale: 1.12, clipPath: "inset(12% 12% 12% 12% round 28px)" },
      { scale: 1, clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.15, ease: "power3.out" }
    );
  }

  const call = document.querySelector(".appel-barre-lien");
  if (call instanceof HTMLElement && !call.getAttribute("data-motion")) {
    call.setAttribute("data-motion", "1");
    gsap.from(call, { y: 28, opacity: 0, duration: 0.55, delay: 0.15, ease: "power3.out" });
  }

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

  if (!started) {
    started = true;
    ScrollTrigger.refresh();
  } else {
    ScrollTrigger.refresh();
  }
}
