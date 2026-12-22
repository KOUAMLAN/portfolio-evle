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
  const [src, setSrc] = useState(jpgSrc);
  const [useWebp, setUseWebp] = useState(true);

  return (
    <span
      className={className}
      style={{ backgroundImage: `url("${jpgSrc}")` }}
    >
      <img
        src={src}
        srcSet={useWebp ? webpSrcSet : undefined}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading="eager"
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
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
