import React, { useEffect, useRef, useState } from "react";
import { PagePhoto } from "../pagePhotos";
import "../photoBanner.css";

const PhotoGallery: React.FC<{ photos: PagePhoto[]; heading?: string; note?: string }> = ({
  photos,
  heading = "Galerie photos",
  note = "Touchez une photo pour l’agrandir, puis passez à la précédente ou à la suivante.",
}) => {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [failedSrc, setFailedSrc] = useState<Record<string, boolean>>({});
  const touchX = useRef(0);

  const closeGallery = () => setGalleryIndex(null);
  const showGalleryPhoto = (delta: number) => {
    setGalleryIndex((current) => {
      if (current === null) return current;
      return (current + delta + photos.length) % photos.length;
    });
  };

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
      <section className="pb-gallery" id="galerie" aria-labelledby="galerie-titre">
        <div className="pb-gallery__inner">
          <h2 id="galerie-titre">{heading}</h2>
          <p>{note}</p>
          <ul
            className={`pb-gallery__grid${
              photos.length === 1 ? " pb-gallery__grid--single" : photos.length === 2 ? " pb-gallery__grid--pair" : ""
            }`}
          >
            {photos.map((photo, index) => (
              <li key={photo.src}>
                <button
                  type="button"
                  className="pb-gallery__item"
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Agrandir la photo ${index + 1}`}
                >
                  {failedSrc[photo.src] ? (
                    <span className="pb-gallery__fallback">{photo.alt}</span>
                  ) : (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={800}
                      height={450}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      onError={() => setFailedSrc((current) => ({ ...current, [photo.src]: true }))}
                    />
                  )}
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
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0].clientX;
          }}
          onTouchEnd={(event) => {
            const delta = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(delta) < 40) return;
            showGalleryPhoto(delta < 0 ? 1 : -1);
          }}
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

export default PhotoGallery;
