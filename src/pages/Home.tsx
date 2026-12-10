import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles, Star, Heart, Leaf } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import Gallery from '../components/Gallery';
import { useLanguage } from '../i18n';

const LotusHero = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" fill="none" className="opacity-20">
    <path d="M100 170C100 170 30 130 30 70C30 42 50 22 78 22C86 22 93 24 100 29C107 24 114 22 122 22C150 22 170 42 170 70C170 130 100 170 100 170Z" fill="currentColor"/>
    <path d="M100 164C100 164 65 140 50 110C57 114 68 118 80 116C86 115 92 112 100 107C108 112 114 115 120 116C132 118 143 114 150 110C135 140 100 164 100 164Z" fill="currentColor" opacity="0.5"/>
    <circle cx="100" cy="102" r="14" fill="currentColor"/>
  </svg>
);

const BotanicalLeaf = ({ className }: { className?: string }) => (
  <svg className={className} width="120" height="180" viewBox="0 0 120 180" fill="none">
    <path d="M60 170C60 170 10 120 10 60C10 20 30 2 60 2C90 2 110 20 110 60C110 120 60 170 60 170Z" fill="currentColor" opacity="0.12"/>
    <path d="M60 170L60 2" stroke="currentColor" strokeWidth="1.5" opacity="0.2"/>
    <path d="M60 60C60 60 30 50 20 30" stroke="currentColor" strokeWidth="1" opacity="0.15"/>
    <path d="M60 90C60 90 85 78 95 55" stroke="currentColor" strokeWidth="1" opacity="0.15"/>
    <path d="M60 120C60 120 35 110 25 90" stroke="currentColor" strokeWidth="1" opacity="0.15"/>
  </svg>
);

const benefitBlocks = [
  {
    image: '/images/jacuzzi.jpg',
    icon: <Leaf size={28} className="text-spa-teal" />,
    title: 'Bien-être et Sérénité',
    desc: 'Un havre de paix pour votre corps et votre esprit.',
  },
  {
    image: '/images/massage-treatment-room.jpg',
    icon: <Sparkles size={28} className="text-spa-teal" />,
    title: 'Soins de Qualité',
    desc: 'Des produits et techniques soigneusement sélectionnés.',
  },
  {
    image: '/images/massage-head.jpg',
    icon: <Star size={28} className="text-spa-teal" />,
    title: 'Professionnalisme',
    desc: 'Une équipe experte à votre service.',
  },
  {
    image: '/images/hammam1.jpg',
    icon: <Heart size={28} className="text-spa-teal" />,
    title: 'Cadre Relaxant',
    desc: 'Un environnement élégant et apaisant.',
  },
];

const homeServiceCards = [
  {
    image: '/images/hammam2.jpg',
    title: 'Rituels Traditionnels',
    description: 'Une expérience authentique alliant tradition et bien-être.',
    details: ['Hammam', 'Gommage', 'Enveloppement', 'Sauna', 'Massage'],
    hash: 'rituels',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a8c82" strokeWidth="2"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/><path d="M12 6v6l4 2"/></svg>,
  },
  {
    image: '/images/massage-treatment-room.jpg',
    title: 'Soins Esthétiques',
    description: 'Des soins adaptés pour révéler votre beauté naturelle.',
    details: ['Visage', 'Mains', 'Pieds'],
    hash: 'soins',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a8c82" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 014-4h4a4 4 0 014 4v2"/></svg>,
  },
  {
    image: '/images/massage-room1.jpg',
    title: 'Massages',
    description: 'Libérez les tensions et retrouvez votre équilibre intérieur.',
    hash: 'massages',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a8c82" strokeWidth="2"><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>,
  },
  {
    image: '/images/jacuzzi.jpg',
    title: 'Cures Bien-être',
    description: 'Des programmes complets pour une transformation durable.',
    details: ['3 jours pour se ressourcer'],
    hash: 'cures',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a8c82" strokeWidth="2"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>,
  },
];

export default function Home() {
  const { t } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
    // Reveal on scroll
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="pt-16">
      {/* ── HERO ───────────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-spa-beige">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/images/hammam2.jpg"
            alt={t('Spa hero')}
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-spa-beige via-spa-beige/80 to-transparent" />
        </div>

        {/* Botanical decorations */}
        <BotanicalLeaf className="absolute left-0 top-0 text-spa-teal pointer-events-none" />
        <BotanicalLeaf className="absolute right-0 bottom-0 text-spa-teal pointer-events-none rotate-180" />

        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="font-script text-5xl md:text-6xl lg:text-7xl text-spa-teal leading-tight">
                Houda Yasmine
              </h1>
              <div className="flex items-center gap-3 my-2">
                <span className="h-px bg-spa-teal w-12"></span>
                <p className="font-serif text-2xl md:text-3xl text-spa-charcoal tracking-wide">Marina &amp; Spa</p>
                <span className="h-px bg-spa-teal w-12"></span>
              </div>
            </div>
            <p className="font-serif italic text-lg md:text-xl text-spa-charcoal/80 leading-relaxed max-w-sm">
              {t('UN SPA RAFFINÉ POUR UN SÉJOUR BIEN-ÊTRE À THE Houda Yasmine Marina & Spa, DES VACANCES APAISANTES À HAMMAMET EN TUNISIE')}
            </p>
            <Link to="/services" className="btn-primary self-start">
              {t('Découvrir nos services')} <ChevronRight size={16} />
            </Link>
          </div>

          {/* Hero right image */}
          <div className="hidden md:block relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl max-h-[500px]">
              <img
                src="/images/massage-head.jpg"
                alt={t('Massage relaxant')}
                className="w-full h-full object-cover"
                style={{ maxHeight: 500 }}
              />
            </div>
            <div className="absolute -bottom-4 -left-6">
              <LotusHero />
            </div>
          </div>
        </div>
      </section>

      {/* ── NOS SERVICES ───────────────────────────────── */}
      <section className="py-20 bg-spa-beige/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12 reveal">
            <svg className="mx-auto mb-3" width="40" height="40" viewBox="0 0 64 64" fill="none">
              <path d="M32 52C32 52 12 42 12 26C12 18 18 12 26 12C28.5 12 30.8 12.8 32.7 14.2C34.6 12.8 36.9 12 39.4 12C47.4 12 53.4 18 53.4 26C53.4 42 32 52 32 52Z" fill="#1a8c82" opacity="0.2"/>
              <path d="M32 50C32 50 24 42 20 32C22 33 25 34 28 33.5C29.5 33.2 31 32.5 32 31.5C33 32.5 34.5 33.2 36 33.5C39 34 42 33 44 32C40 42 32 50 32 50Z" fill="#1a8c82"/>
              <circle cx="32" cy="30" r="4" fill="#1a8c82"/>
            </svg>
            <div className="lotus-divider">
              <span className="h-px bg-spa-teal/30 w-16"></span>
              <h2 className="section-title">{t('Nos Services')}</h2>
              <span className="h-px bg-spa-teal/30 w-16"></span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeServiceCards.map((card, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <ServiceCard {...card} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALERIE ─────────────────────────────────────── */}
      <Gallery />

      {/* ── POURQUOI NOUS CHOISIR ───────────────────────── */}
      <section className="py-16 bg-spa-beige/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
            {/* Benefits */}
            <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefitBlocks.map((b, i) => (
                <div key={i} className="reveal flex flex-col items-center text-center gap-3 overflow-hidden rounded-2xl bg-white pb-4 shadow-md" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="relative h-24 w-full">
                    <img src={b.image} alt="" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute -bottom-4 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-white shadow">
                      {b.icon}
                    </div>
                  </div>
                  <h3 className="mt-2 px-3 font-serif font-medium text-sm text-spa-charcoal leading-tight">{t(b.title)}</h3>
                  <p className="px-3 text-spa-gray text-xs font-sans leading-relaxed">{t(b.desc)}</p>
                </div>
              ))}
            </div>

            {/* Contact CTA card */}
            <div className="md:col-span-2 reveal">
              <div className="bg-spa-teal rounded-2xl p-8 text-white relative overflow-hidden">
                <img src="/images/jacuzzi.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
                <div className="absolute inset-0 bg-spa-teal/70" />
                <BotanicalLeaf className="absolute -right-6 -bottom-6 text-white opacity-10 w-32" />
                <div className="relative">
                  <h3 className="font-serif text-2xl font-medium mb-2">{t('Contactez-nous')}</h3>
                  <p className="font-sans text-white/80 text-sm mb-6">{t('Pour réserver votre moment de détente.')}</p>
                  <Link to="/contact" className="btn-white text-xs">
                    {t('Nous contacter →')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOTRE RESPONSABLE ──────────────────────────── */}
      <section className="py-16 md:py-20 bg-spa-cream">
        <div className="max-w-5xl mx-auto px-4">
          <div className="reveal relative overflow-hidden rounded-3xl border border-spa-teal/10 bg-white shadow-xl">
            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-spa-beige/70" />
            <div className="relative grid items-center gap-8 p-7 sm:p-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 md:p-14">
              <div className="mx-auto w-full max-w-[280px]">
                <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-spa-beige shadow-lg ring-1 ring-spa-teal/15">
                  <img
                    src="/images/avatar.jpg"
                    alt={t('Portrait de la responsable du spa')}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-spa-beige px-4 py-2 text-xs font-medium tracking-wide text-spa-teal">
                  <span className="h-2 w-2 rounded-full bg-spa-teal" />
                  {t('À votre écoute')}
                </div>
              </div>

              <div className="text-center md:text-left">
                <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
                  <span className="h-px w-10 bg-spa-teal/40" />
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-spa-teal">
                    {t('Votre bien-être avant tout')}
                  </p>
                </div>
                <h2 className="font-serif text-4xl font-medium text-spa-charcoal sm:text-5xl">
                  Imen Chihaoui
                </h2>
                <p className="mt-2 font-serif text-xl italic text-spa-teal">
                  {t('Responsable du spa')}
                </p>
                <p className="mx-auto mt-5 max-w-lg font-sans text-base leading-relaxed text-spa-gray md:mx-0">
                  {t('Toute l’équipe vous accueille avec attention pour faire de chaque visite un véritable moment de détente.')}
                </p>
                <div className="mt-7 flex items-center justify-center gap-3 md:justify-start">
                  <span className="h-px w-8 bg-spa-teal/30" />
                  <Sparkles size={18} className="text-spa-teal/70" />
                  <span className="h-px w-8 bg-spa-teal/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
