import React, { useEffect, useRef, useState } from "react";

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
  const wrapRef = useRef<HTMLSpanElement>(null);
  const jpgSrc = `/image/${name}.jpg`;
  const webpSrcSet = `/image/${name}-400.webp 400w, /image/${name}-800.webp 800w`;
  const [src, setSrc] = useState(`/image/${name}-400.webp`);
  const [useWebp, setUseWebp] = useState(true);
  const [visible, setVisible] = useState(priority);

  useEffect(() => {
    if (priority || visible) return;
    const node = wrapRef.current;
    if (!node) return;
    const show = () => setVisible(true);
    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          show();
          observer.disconnect();
        }
      },
      { rootMargin: "80px 0px" }
    );
    observer.observe(node);
    window.addEventListener("scroll", show, { once: true, passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", show);
    };
  }, [priority, visible]);

  return (
    <span ref={wrapRef} className={className}>
      {visible ? (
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
      ) : (
        <img alt={alt} width={width} height={height} />
      )}
    </span>
  );
};

export default ResponsivePhoto;
