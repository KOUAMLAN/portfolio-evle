import React, { useLayoutEffect } from "react";

export const VIDEO_TITLE = "Un site web qui transforme vos visiteurs en\u00A0clients";
const POSTER_SRC = "/image/video-lcp-640.webp?v=reel20261229";
const POSTER_SRCSET = "/image/video-lcp-480.webp?v=reel20261229 480w, /image/video-lcp-640.webp?v=reel20261229 640w";
const POSTER_SIZES = "(min-width: 1024px) 32rem, (min-width: 640px) 28rem, min(22rem, 90vw)";
const POSTER_ALT = "Vitrine d’une boulangerie avec des pains";

function ensurePoster() {
  const existing = document.getElementById("lcp-hero");
  let img: HTMLImageElement;
  if (existing instanceof HTMLImageElement) {
    img = existing;
  } else {
    img = document.createElement("img");
    img.id = "lcp-hero";
    img.src = POSTER_SRC;
    img.srcset = POSTER_SRCSET;
    img.sizes = POSTER_SIZES;
    img.width = 640;
    img.height = 360;
    img.fetchPriority = "high";
    img.decoding = "sync";
  }
  img.alt = POSTER_ALT;
  img.classList.remove("lcp-pending");
  img.classList.add("home-video-poster");
  return img;
}

const HomeVideo: React.FC = () => {
  useLayoutEffect(() => {
    const frame = document.querySelector(".home-video-frame");
    if (!(frame instanceof HTMLElement)) return;
    document.getElementById("lcp-copy")?.remove();
    const img = ensurePoster();
    if (img.parentElement !== frame) frame.appendChild(img);
  }, []);

  return (
    <div id="video" className="hero-video scroll-mt-28">
      <h2 id="video-title" className="hero-video-title">
        {VIDEO_TITLE}
      </h2>
      <div className="hero-frame home-video-frame photo-3d relative w-full max-w-[20rem] min-[360px]:max-w-[22rem] sm:max-w-[28rem] md:max-w-[32rem] aspect-[16/9] mx-auto" />
    </div>
  );
};

export default HomeVideo;
