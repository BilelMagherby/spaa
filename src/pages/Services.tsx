import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Euro, Calendar } from 'lucide-react';
import { rituels, estheticServices, massages, cures } from '../data/services';
import { contactInfo } from '../data/contact';
import { useLanguage } from '../i18n';

const SectionHeader = ({ id, title }: { id: string; title: string }) => {
  const { t } = useLanguage();
  return (
    <div id={id} className="pt-8 pb-10 text-center scroll-mt-24">
      <div className="lotus-divider mb-2">
        <span className="h-px bg-spa-teal/30 w-16"></span>
        <h2 className="text-3xl md:text-4xl font-serif font-medium text-spa-charcoal">{t(title)}</h2>
        <span className="h-px bg-spa-teal/30 w-16"></span>
      </div>
    </div>
  );
};

function ReserverBtn({ service }: { service: string }) {
  const { t } = useLanguage();
  const waNumber = contactInfo.whatsapp.replace(/\D/g, '');
  const text = `${t('Bonjour Houda Yasmine Marina & Spa, je souhaite réserver ce soin :')} ${service}.`;
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary text-xs"
    >
      <Calendar size={13} /> {t('Réserver ce soin')}
    </a>
  );
}

export default function Services() {
  const { t } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="pt-20 pb-20">
      {/* Page hero */}
      <div className="bg-spa-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/massage-treatment-room.jpg" alt="" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 py-16 text-center">
          <svg className="mx-auto mb-4" width="48" height="48" viewBox="0 0 64 64" fill="none">
            <path d="M32 52C32 52 12 42 12 26C12 18 18 12 26 12C28.5 12 30.8 12.8 32.7 14.2C34.6 12.8 36.9 12 39.4 12C47.4 12 53.4 18 53.4 26C53.4 42 32 52 32 52Z" fill="#1a8c82" opacity="0.2"/>
            <path d="M32 50C32 50 24 42 20 32C22 33 25 34 28 33.5C29.5 33.2 31 32.5 32 31.5C33 32.5 34.5 33.2 36 33.5C39 34 42 33 44 32C40 42 32 50 32 50Z" fill="#1a8c82"/>
            <circle cx="32" cy="30" r="4" fill="#1a8c82"/>
          </svg>
          <h1 className="font-serif text-4xl md:text-5xl text-spa-charcoal mb-3">{t('Nos Services')}</h1>
          <p className="font-sans text-spa-gray text-base max-w-lg mx-auto">
            {t('Découvrez notre gamme complète de soins et rituels pour votre bien-être.')}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">

        {/* ── LES RITUELS ───────────────────────── */}
        <SectionHeader id="rituels" title="Les Rituels" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {rituels.map((r) => (
            <div key={r.id} className="card reveal">
              <div className="relative h-52 overflow-hidden">
                <img src="/images/jacuzzi.jpg" alt={t(r.title)} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-3 left-3 font-serif text-white text-xl font-medium">{t(r.title)}</span>
              </div>
              <div className="p-6 flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {r.services.map(s => (
                    <span key={s} className="bg-spa-beige text-spa-teal text-xs font-sans px-3 py-1 rounded-full">
                      {t(s)}
                    </span>
                  ))}
                </div>
                <div className="flex gap-6 mt-2">
                  <div className="flex items-center gap-2">
                    <Euro size={18} className="text-spa-teal" />
                    <div>
                      <div className="text-xs text-spa-gray font-sans">{t('Europe')}</div>
                      <div className="font-serif font-semibold text-spa-teal text-xl">{r.price_eur}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-spa-teal font-bold text-sm">DT</span>
                    <div>
                      <div className="text-xs text-spa-gray font-sans">{t('Tunisie')}</div>
                      <div className="font-serif font-semibold text-spa-teal text-xl">{r.price_dt}</div>
                    </div>
                  </div>
                </div>
                <ReserverBtn service={`${t('Rituel')} ${r.id} – ${r.services.map(t).join(' + ')}`} />
              </div>
            </div>
          ))}
        </div>

        {/* ── SOINS ESTHÉTIQUES ─────────────────── */}
        <SectionHeader id="soins" title="Les Soins Esthétiques" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="card reveal overflow-hidden">
            <div className="h-56 overflow-hidden">
              <img src="/images/massage-treatment-room.jpg" alt={t('Soins esthétiques')} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <div className="divide-y divide-gray-100">
                {estheticServices.map((s) => (
                  <div key={s.name} className="flex items-center justify-between py-3">
                    <span className="font-sans text-spa-charcoal text-sm">{s.name}</span>
                    <span className="font-serif font-semibold text-spa-teal text-base">{s.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 reveal">
            <div className="card overflow-hidden flex-1">
              <img src="/images/massage-treatment-room.jpg" alt={t('Soin visage')} className="w-full h-40 object-cover" />
              <div className="p-5">
                <h3 className="font-serif text-xl text-spa-charcoal mb-2">{t('Soins du Visage')}</h3>
                <p className="text-spa-gray text-sm font-sans mb-4">
                  {t("De la pose de masque au soin double jeunesse, nos protocoles visage s'adaptent à chaque peau pour un résultat visible et durable.")}
                </p>
                <ReserverBtn service={t('Soin basique de visage')} />
              </div>
            </div>
            <div className="card overflow-hidden">
              <img src="/images/massage-treatment-room.jpg" alt={t('Beauté mains pieds')} className="w-full h-36 object-cover" />
              <div className="p-5">
                <h3 className="font-serif text-xl text-spa-charcoal mb-2">{t('Mains & Pieds')}</h3>
                <p className="text-spa-gray text-sm font-sans mb-4">
                  {t('Beauté des mains à 60 DT · Beauté des pieds à 120 DT')}
                </p>
                <ReserverBtn service={t('Beauté des Mains')} />
              </div>
            </div>
          </div>
        </div>

        {/* ── MASSAGES ──────────────────────────── */}
        <SectionHeader id="massages" title="Les Soins Secs – Massages" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {massages.map((m, i) => (
            <div key={m.name} className="card reveal flex flex-col" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <div className="h-44 overflow-hidden">
                <img src={m.image} alt={t(m.name)} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div className="p-5 flex flex-col flex-1 gap-3">
                <h3 className="font-serif font-medium text-lg text-spa-charcoal">{t(m.name)}</h3>
                <p className="text-spa-gray text-xs font-sans leading-relaxed flex-1">{t(m.description)}</p>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-spa-gray text-xs">
                    <Clock size={13} />
                    <span>{t(m.duration)}</span>
                  </div>
                  <span className="font-serif font-semibold text-spa-teal text-lg">{m.price}</span>
                </div>
                <ReserverBtn service={t(m.name)} />
              </div>
            </div>
          ))}
        </div>

        {/* ── CURES ─────────────────────────────── */}
        <SectionHeader id="cures" title="Les Cures Bien-être" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {cures.map((c, i) => (
            <div key={c.id} className="card reveal flex flex-col" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="h-48 overflow-hidden relative">
                <img src={c.image} alt={t(c.name)} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-spa-tealDark/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-2 text-xs font-sans text-white/80 mb-1">
                    <Clock size={12} /> {t(c.duration)}
                  </div>
                  <h3 className="font-serif text-lg font-medium">{t(c.name)}</h3>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1 gap-4">
                <ul className="flex flex-col gap-2">
                  {c.includes.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm font-sans text-spa-charcoal">
                      <span className="text-spa-teal mt-1">✦</span>
                      {t(item)}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="font-serif font-bold text-spa-teal text-2xl">{c.price}</span>
                  <ReserverBtn service={`${t(c.name)} (${t(c.duration)})`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="reveal relative mt-10 overflow-hidden rounded-2xl bg-spa-teal p-10 text-center text-white">
          <img src="/images/jacuzzi.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-spa-teal/70" />
          <div className="relative">
            <h3 className="font-serif text-3xl mb-3">{t('Prête à vous offrir ce moment ?')}</h3>
            <p className="font-sans text-white/80 mb-6 max-w-md mx-auto">
              {t("Contactez-nous pour réserver votre soin ou obtenir plus d’informations.")}
            </p>
            <Link to="/contact" className="btn-white">
              {t('Réserver maintenant →')}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
