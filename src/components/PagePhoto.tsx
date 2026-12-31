import React from "react";
import { photosForPath, type PagePhoto as PagePhotoData } from "../pagePhotos";

const PagePhoto: React.FC<{ path?: string; photo?: PagePhotoData }> = ({ path, photo }) => {
  const current = photo ?? (path ? photosForPath(path)[0] : undefined);
  if (!current) return null;

  return (
    <figure className="page-photo photo-3d">
      <img
        src={current.src}
        alt={current.alt}
        width={800}
        height={450}
        loading="eager"
        decoding="async"
      />
    </figure>
  );
};

export default PagePhoto;
