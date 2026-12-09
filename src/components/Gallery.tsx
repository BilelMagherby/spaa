import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/gallery';
import { useLanguage } from '../i18n';

export default function Gallery() {
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const previewImages = showAll ? galleryImages : galleryImages.slice(0, 5);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
  }, [lightboxIndex]);

  const next = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape')     closeLightbox();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIndex, prev, next]);

  return (
    <section id="galerie" className="py-20 bg-spa-cream">
      <div className="max-w-6xl mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-12">
          <svg className="mx-auto mb-3" width="40" height="40" viewBox="0 0 64 64" fill="none">
            <path d="M32 52C32 52 12 42 12 26C12 18 18 12 26 12C28.5 12 30.8 12.8 32.7 14.2C34.6 12.8 36.9 12 39.4 12C47.4 12 53.4 18 53.4 26C53.4 42 32 52 32 52Z" fill="#1a8c82" opacity="0.2"/>
            <path d="M32 50C32 50 24 42 20 32C22 33 25 34 28 33.5C29.5 33.2 31 32.5 32 31.5C33 32.5 34.5 33.2 36 33.5C39 34 42 33 44 32C40 42 32 50 32 50Z" fill="#1a8c82"/>
            <circle cx="32" cy="30" r="4" fill="#1a8c82"/>
          </svg>
          <div className="lotus-divider">
            <span className="h-px bg-spa-teal/30 w-16"></span>
            <h2 className="section-title">{t('Notre Galerie')}</h2>
            <span className="h-px bg-spa-teal/30 w-16"></span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 auto-rows-fr">
          {previewImages.map((img, i) => {
            if (i === 2 && !showAll) {
              return (
                <div key="cta-tile"
                  className="bg-spa-teal rounded-2xl flex flex-col items-center justify-center gap-4 p-4 text-white text-center cursor-pointer hover:bg-spa-tealDark transition-colors col-span-1"
                  style={{ minHeight: 180 }}
                  onClick={() => setShowAll(true)}
                >
                  <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
                    <path d="M32 52C32 52 12 42 12 26C12 18 18 12 26 12C28.5 12 30.8 12.8 32.7 14.2C34.6 12.8 36.9 12 39.4 12C47.4 12 53.4 18 53.4 26C53.4 42 32 52 32 52Z" fill="white" opacity="0.3"/>
                    <path d="M32 50C32 50 24 42 20 32C22 33 25 34 28 33.5C29.5 33.2 31 32.5 32 31.5C33 32.5 34.5 33.2 36 33.5C39 34 42 33 44 32C40 42 32 50 32 50Z" fill="white"/>
                    <circle cx="32" cy="30" r="4" fill="white"/>
                  </svg>
                  <div>
                    <p className="font-serif font-medium text-base">{t('Découvrez')}</p>
                    <p className="font-serif text-sm">{t('notre espace Spa')}</p>
                  </div>
                  <button className="btn-white text-xs px-4 py-2">
                    {t('Voir plus de photos →')}
                  </button>
                </div>
              );
            }
            return (
              <div
                key={img.id}
                className="relative rounded-2xl overflow-hidden cursor-pointer group"
                style={{ minHeight: 180 }}
                onClick={() => openLightbox(galleryImages.indexOf(img))}
              >
                <img
                  src={img.src}
                  alt={t(img.alt)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ minHeight: 180 }}
                />
                <div className="absolute inset-0 bg-spa-teal/0 group-hover:bg-spa-teal/20 transition-colors duration-300 rounded-2xl" />
                <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-xs font-sans bg-black/40 rounded-full px-2 py-1">{t(img.alt)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {showAll && (
          <div className="text-center mt-6">
            <button onClick={() => setShowAll(false)} className="btn-outline text-sm">
              {t('Voir moins')}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-overlay fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-spa-accent transition-colors"
            onClick={closeLightbox}
          >
            <X size={32} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-spa-accent transition-colors bg-black/30 rounded-full p-2"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft size={32} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-spa-accent transition-colors bg-black/30 rounded-full p-2"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight size={32} />
          </button>
          <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryImages[lightboxIndex].src}
              alt={t(galleryImages[lightboxIndex].alt)}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <p className="text-white/70 text-center mt-3 font-sans text-sm">
              {t(galleryImages[lightboxIndex].alt)} &nbsp;·&nbsp; {lightboxIndex + 1} / {galleryImages.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
