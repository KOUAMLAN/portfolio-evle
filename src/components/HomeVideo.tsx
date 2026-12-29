import React, { useLayoutEffect } from "react";

export const VIDEO_TITLE = "Un site web qui transforme vos visiteurs en clients";
const POSTER_SRC = "/image/video-lcp-640.webp?v=reel20261229";
const POSTER_SRCSET = "/image/video-lcp-480.webp?v=reel20261229 480w, /image/video-lcp-640.webp?v=reel20261229 640w";
const POSTER_SIZES = "(min-width: 1024px) 32rem, (min-width: 640px) 28rem, min(22rem, 90vw)";
const POSTER_ALT = "Vitrine d’une boulangerie avec des pains";

function ensurePoster() {
  let img = document.getElementById("lcp-hero");
  if (!(img instanceof HTMLImageElement)) {
    const created = document.createElement("img");
    created.id = "lcp-hero";
    created.src = POSTER_SRC;
    created.srcset = POSTER_SRCSET;
    created.sizes = POSTER_SIZES;
    created.alt = POSTER_ALT;
    created.width = 640;
    created.height = 360;
    created.fetchPriority = "high";
    created.decoding = "sync";
    img = created;
  }
  img.classList.remove("lcp-pending");
  img.classList.add("home-video-poster");
  return img;
}

const HomeVideo: React.FC = () => {
  useLayoutEffect(() => {
    const frame = document.getElementById("home-hero-photo");
    if (!frame) return;
    document.getElementById("lcp-copy")?.remove();
    frame.prepend(ensurePoster());
  }, []);

  return (
    <div id="video" className="hero-video scroll-mt-28">
      <h2 id="video-title" className="hero-video-title">
        {VIDEO_TITLE}
      </h2>
      <div
        id="home-hero-photo"
        className="hero-frame home-video-frame relative w-full max-w-[20rem] min-[360px]:max-w-[22rem] sm:max-w-[28rem] md:max-w-[32rem] aspect-[16/9] mx-auto"
      />
    </div>
  );
};

export default HomeVideo;
