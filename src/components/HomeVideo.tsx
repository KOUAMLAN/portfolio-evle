import React, { useLayoutEffect, useRef, useState } from "react";

const VIDEO_SRC = "/video/accueil.mp4?v=etHVyz4lomk";
export const VIDEO_TITLE = "Un site web qui transforme vos visiteurs en clients";
const POSTER_SRC = "/image/video-lcp-640.webp?v=reel20261229";
const POSTER_SRCSET = "/image/video-lcp-480.webp?v=reel20261229 480w, /image/video-lcp-640.webp?v=reel20261229 640w";
const POSTER_SIZES = "(min-width: 1024px) 32rem, (min-width: 640px) 28rem, min(22rem, 90vw)";
const POSTER_ALT = `Aperçu : ${VIDEO_TITLE}`;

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
  const [playing, setPlaying] = useState(false);
  const playRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    if (playing) {
      const video = videoRef.current;
      if (!video) return;
      void video.play().catch(() => {
        video.controls = true;
      });
      return;
    }
    const button = playRef.current;
    if (!button) return;
    document.getElementById("lcp-copy")?.remove();
    button.prepend(ensurePoster());
  }, [playing]);

  return (
    <div id="video" className="hero-video scroll-mt-28">
      <h2 id="video-title" className="hero-video-title">
        {VIDEO_TITLE}
      </h2>
      <div className="hero-frame home-video-frame photo-3d relative w-full max-w-[20rem] min-[360px]:max-w-[22rem] sm:max-w-[28rem] md:max-w-[32rem] aspect-[16/9] mx-auto">
        {playing ? (
          <video
            ref={videoRef}
            className="home-video-player"
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            controls
            playsInline
            autoPlay
            preload="auto"
            aria-label={VIDEO_TITLE}
            onEnded={() => setPlaying(false)}
          />
        ) : (
          <button
            ref={playRef}
            type="button"
            className="home-video-play"
            onClick={() => setPlaying(true)}
            aria-label={`Lire la vidéo : ${VIDEO_TITLE}`}
          >
            <span className="home-video-play-icon" aria-hidden="true" />
          </button>
        )}
      </div>
      {playing ? null : (
        <p className="hero-video-watch">
          <button
            type="button"
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold"
            onClick={() => setPlaying(true)}
          >
            Regarder la vidéo
          </button>
        </p>
      )}
    </div>
  );
};

export default HomeVideo;
