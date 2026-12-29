import React from "react";

const HomePhoto: React.FC = () => {
  return (
    <section id="atelier" aria-labelledby="atelier-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="atelier-title" className="text-2xl sm:text-4xl font-heading font-extrabold text-secondary mb-3 leading-tight">
          Un artisan, un appel, un site qui répond
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Vos clients doivent pouvoir vous joindre tout de suite, depuis le téléphone comme depuis l’ordinateur.
        </p>
        <span className="photo-3d">
        <img
          src="/image/hero-lcp-800.webp"
          srcSet="/image/hero-lcp-480.webp 480w, /image/hero-lcp-800.webp 800w, /image/hero-lcp-1024.webp 1024w"
          sizes="(min-width: 768px) 40rem, min(22rem, 90vw)"
          alt="Électricien en intervention sur un tableau électrique"
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="w-full max-w-[40rem] mx-auto h-auto rounded-3xl border-4 border-white shadow-2xl object-cover object-center bg-[#f7f7f8]"
        />
        </span>
      </div>
    </section>
  );
};

export default HomePhoto;
