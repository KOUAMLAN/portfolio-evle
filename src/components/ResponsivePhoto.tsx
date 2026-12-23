import React, { useState } from "react";

type ResponsivePhotoProps = {
  name: string;
  alt: string;
  className?: string;
  sizes: string;
  width: number;
  height: number;
  priority?: boolean;
};

const ResponsivePhoto: React.FC<ResponsivePhotoProps> = ({
  name,
  alt,
  className,
  sizes,
  width,
  height,
  priority = false,
}) => {
  const jpgSrc = `/image/${name}.jpg`;
  const webpSrcSet = `/image/${name}-400.webp 400w, /image/${name}-800.webp 800w`;
  const [src, setSrc] = useState(`/image/${name}-400.webp`);
  const [useWebp, setUseWebp] = useState(true);

  return (
    <span className={className}>
      <img
        src={useWebp ? src : jpgSrc}
        srcSet={useWebp ? webpSrcSet : undefined}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
        onError={() => {
          if (useWebp) {
            setUseWebp(false);
            setSrc(jpgSrc);
          }
        }}
      />
    </span>
  );
};

export default ResponsivePhoto;
