import React, { useEffect, useState } from "react";
import { PagePhoto } from "../pagePhotos";
import "../photoBanner.css";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const PhotoBannerGallery: React.FC<{ photos: PagePhoto[]; heading?: string }> = ({
  photos,
  heading = "Galerie photos",
}) => {
  const [bannerIndex, setBannerIndex] = useState(0);
  const [pauseBanner, setPauseBanner] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const closeGallery = () => setGalleryIndex(null);
  const showGalleryPhoto = (delta: number) => {
    setGalleryIndex((current) => {
      if (current === null) return current;
      return (current + delta + photos.length) % photos.length;
    });
  };

  useEffect(() => {
    if (pauseBanner || prefersReducedMotion() || photos.length < 2) return;
    const timer = window.setInterval(() => {
      setBannerIndex((current) => (current + 1) % photos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [pauseBanner, photos.length]);

  useEffect(() => {
    if (galleryIndex === null) return;
    document.body.classList.add("pb-lightbox-open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") showGalleryPhoto(1);
      if (event.key === "ArrowLeft") showGalleryPhoto(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("pb-lightbox-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [galleryIndex, photos.length]);

  if (!photos.length) return null;

  return (
    <>
      <section className="pb-banner" aria-roledescription="carrousel" aria-label="Bannière de photos">
        <div className="pb-banner__viewport">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={`pb-banner__slide${index === bannerIndex ? " is-active" : ""}`}
              onClick={() => setGalleryIndex(index)}
              aria-hidden={index !== bannerIndex}
              tabIndex={index === bannerIndex ? 0 : -1}
              aria-label={`Agrandir la photo ${index + 1} de la bannière`}
            >
              <img src={photo.src} alt={photo.alt} width={1600} height={740} />
            </button>
          ))}
          <button
            type="button"
            className="pb-banner__ctrl pb-banner__ctrl--prev"
            aria-label="Photo précédente de la bannière"
            onClick={() => {
              setPauseBanner(true);
              setBannerIndex((current) => (current - 1 + photos.length) % photos.length);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="pb-banner__ctrl pb-banner__ctrl--next"
            aria-label="Photo suivante de la bannière"
            onClick={() => {
              setPauseBanner(true);
              setBannerIndex((current) => (current + 1) % photos.length);
            }}
          >
            ›
          </button>
          <div className="pb-banner__dots">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                className={index === bannerIndex ? "is-active" : ""}
                aria-label={`Afficher la photo ${index + 1}`}
                aria-current={index === bannerIndex ? "true" : undefined}
                onClick={() => {
                  setPauseBanner(true);
                  setBannerIndex(index);
                }}
              />
            ))}
          </div>
        </div>
        <p className="pb-banner__status">
          Photo {bannerIndex + 1} / {photos.length}. Touchez la photo pour l’agrandir.
        </p>
      </section>

      <section className="pb-gallery" id="galerie" aria-labelledby="galerie-titre">
        <div className="pb-gallery__inner">
          <h2 id="galerie-titre">{heading}</h2>
          <p>Touchez une photo pour l’agrandir, puis passez à la précédente ou à la suivante.</p>
          <ul className="pb-gallery__grid">
            {photos.map((photo, index) => (
              <li key={photo.src}>
                <button
                  type="button"
                  className="pb-gallery__item"
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Agrandir la photo ${index + 1}`}
                >
                  <img src={photo.src} alt={photo.alt} width={800} height={560} loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {galleryIndex !== null ? (
        <div
          className="pb-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="galerie-lightbox-titre"
          onClick={closeGallery}
        >
          <div className="pb-lightbox__panel" onClick={(event) => event.stopPropagation()}>
            <p id="galerie-lightbox-titre" className="pb-lightbox__label">
              Photo {galleryIndex + 1} / {photos.length}
            </p>
            <img src={photos[galleryIndex].src} alt={photos[galleryIndex].alt} />
            <div className="pb-lightbox__nav">
              <button type="button" onClick={() => showGalleryPhoto(-1)}>
                Précédente
              </button>
              <button type="button" onClick={closeGallery}>
                Fermer
              </button>
              <button type="button" onClick={() => showGalleryPhoto(1)}>
                Suivante
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default PhotoBannerGallery;
