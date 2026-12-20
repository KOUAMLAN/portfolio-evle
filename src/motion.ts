import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let started = false;
let lenisStarted = false;

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function startLenis() {
  if (lenisStarted || reduceMotion()) return;
  try {
    lenisStarted = true;
    document.documentElement.style.scrollBehavior = "auto";
    const lenis = new Lenis({ autoRaf: false, lerp: 0.08 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } catch {
    lenisStarted = false;
  }
}

function bindTilt(card: HTMLElement) {
  if (card.dataset.tilt === "1" || reduceMotion()) return;
  card.dataset.tilt = "1";
  card.addEventListener("mousemove", (event) => {
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    gsap.to(card, {
      rotateY: x * 8,
      rotateX: -y * 8,
      y: -8,
      transformPerspective: 1000,
      duration: 0.28,
      ease: "power2.out",
    });
  });
  card.addEventListener("mouseleave", () => {
    gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: 0.45, ease: "power3.out" });
  });
}

function bindMagnetic(button: HTMLElement) {
  if (button.dataset.magnet === "1" || reduceMotion()) return;
  button.dataset.magnet = "1";
  button.addEventListener("mousemove", (event) => {
    const box = button.getBoundingClientRect();
    gsap.to(button, {
      x: (event.clientX - box.left - box.width / 2) * 0.18,
      y: (event.clientY - box.top - box.height / 2) * 0.18,
      duration: 0.2,
      ease: "power2.out",
    });
  });
  button.addEventListener("mouseleave", () => {
    gsap.to(button, { x: 0, y: 0, duration: 0.35, ease: "power3.out" });
  });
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
    bindMagnetic(call);
  }

  document.querySelectorAll("main section, main article").forEach((item) => {
    if (!(item instanceof HTMLElement) || item.dataset.motion === "1") return;
    if (item.id === "hero") return;
    item.dataset.motion = "1";
    gsap.from(item, {
      y: 48,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 88%",
        toggleActions: "play none none none",
      },
    });
  });

  document.querySelectorAll(".carte-realisation").forEach((card, index) => {
    if (!(card instanceof HTMLElement)) return;
    bindTilt(card);
    const photo = card.querySelector(".carte-realisation-photo img");
    if (photo instanceof HTMLElement && photo.dataset.motion !== "1") {
      photo.dataset.motion = "1";
      gsap.fromTo(
        photo,
        { scale: 1.16, clipPath: "inset(10% 10% 10% 10%)" },
        {
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          delay: index * 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        }
      );
    }
  });

  document.querySelectorAll(".btn-call, .btn-anim").forEach((button) => {
    if (button instanceof HTMLElement) bindMagnetic(button);
  });

  document.documentElement.dataset.motion = "ok";

  if (!started) {
    started = true;
    ScrollTrigger.refresh();
  } else {
    ScrollTrigger.refresh();
  }
}
