import React, { useEffect, useState } from "react";
import { PERSONAL_INFO } from "../personal";

const VIDEO_ID = "Ubrcg7VKsSY";
const VIDEO_SRC = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`;

const HomeVideo: React.FC<{ startPlaying?: boolean }> = ({ startPlaying = false }) => {
  const [playing, setPlaying] = useState(startPlaying);

  useEffect(() => {
    if (startPlaying) setPlaying(true);
  }, [startPlaying]);

  return (
    <section id="video" aria-labelledby="video-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="video-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary mb-3">
          Voir la vidéo
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Lancez la vidéo, puis appelez pour parler de votre site.
        </p>
        <div className="home-video-frame">
          {playing ? (
            <iframe
              className="home-video-iframe"
              src={VIDEO_SRC}
              title="Vidéo EVLE-Création"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              className="home-video-play"
              onClick={() => setPlaying(true)}
              aria-label="Lire la vidéo"
            >
              <img
                src="/image/video-pub.jpg"
                alt="Aperçu de la vidéo EVLE-Création"
                width={640}
                height={360}
                loading="lazy"
                decoding="async"
              />
              <span className="home-video-play-icon" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-5 mb-1">
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary hover:bg-black font-semibold whitespace-nowrap"
          >
            Appeler le {PERSONAL_INFO.phone}
          </a>
        </p>
      </div>
    </section>
  );
};

export default HomeVideo;
