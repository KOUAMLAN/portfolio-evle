import React from "react";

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
  const avifSrcSet = `/image/${name}-400.avif 400w, /image/${name}-800.avif 800w`;
  const webpSrcSet = `/image/${name}-400.webp 400w, /image/${name}-800.webp 800w`;

  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={`/image/${name}.jpg`}
        alt={alt}
        className={className}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
      />
    </picture>
  );
};

export default ResponsivePhoto;
