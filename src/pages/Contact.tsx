import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { contactInfo } from '../data/contact';
import { useLanguage } from '../i18n';

const FbIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);
const IgIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function Contact() {
  const { t } = useLanguage();
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    // Read ?service= query param
    const params = new URLSearchParams(window.location.search);
    const svc = params.get('service');
    if (svc) setPreselectedService(decodeURIComponent(svc));
  }, []);

  const hasContactInfo = contactInfo.phone || contactInfo.email || contactInfo.address;

  return (
    <main className="pt-20 pb-20">
      {/* Page hero */}
      <div className="bg-spa-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/jacuzzi.jpg" alt="" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 py-16 text-center">
          <svg className="mx-auto mb-4" width="48" height="48" viewBox="0 0 64 64" fill="none">
            <path d="M32 52C32 52 12 42 12 26C12 18 18 12 26 12C28.5 12 30.8 12.8 32.7 14.2C34.6 12.8 36.9 12 39.4 12C47.4 12 53.4 18 53.4 26C53.4 42 32 52 32 52Z" fill="#1a8c82" opacity="0.2"/>
            <path d="M32 50C32 50 24 42 20 32C22 33 25 34 28 33.5C29.5 33.2 31 32.5 32 31.5C33 32.5 34.5 33.2 36 33.5C39 34 42 33 44 32C40 42 32 50 32 50Z" fill="#1a8c82"/>
            <circle cx="32" cy="30" r="4" fill="#1a8c82"/>
          </svg>
          <h1 className="font-serif text-4xl md:text-5xl text-spa-charcoal mb-3">{t('Contact & Réservation')}</h1>
          <p className="font-sans text-spa-gray text-base max-w-lg mx-auto">
            {t('Réservez votre moment de bien-être ou contactez-nous pour toute question.')}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* ── Contact info + side ── */}
          <div className="flex flex-col gap-8">
            {/* Info cards */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-md">
              <div className="relative h-36">
                <img src="/images/hammam2.jpg" alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h2 className="absolute bottom-4 left-8 font-serif text-2xl text-white">{t('Nos Coordonnées')}</h2>
              </div>
              <div className="p-8">

              {!hasContactInfo && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 font-sans mb-6">
                  {t('⚙️ Les coordonnées seront affichées ici une fois configurées dans')} <code>src/data/contact.ts</code>.
                </div>
              )}

              <div className="flex flex-col gap-5">
                {contactInfo.phone && (
                  <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-full bg-spa-beige flex items-center justify-center group-hover:bg-spa-teal/10 transition-colors shrink-0">
                      <Phone size={18} className="text-spa-teal" />
                    </div>
                    <div>
                      <div className="text-xs text-spa-gray font-sans">{t('Téléphone')}</div>
                      <div className="font-sans font-medium text-spa-charcoal">{contactInfo.phone}</div>
                    </div>
                  </a>
                )}
                {contactInfo.whatsapp && (
                  <a href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-full bg-spa-beige flex items-center justify-center group-hover:bg-green-50 transition-colors shrink-0">
                      <MessageCircle size={18} className="text-green-500" />
                    </div>
                    <div>
                      <div className="text-xs text-spa-gray font-sans">{t('WhatsApp')}</div>
                      <div className="font-sans font-medium text-spa-charcoal">{contactInfo.whatsapp}</div>
                    </div>
                  </a>
                )}
                {contactInfo.email && (
                  <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-full bg-spa-beige flex items-center justify-center group-hover:bg-spa-teal/10 transition-colors shrink-0">
                      <Mail size={18} className="text-spa-teal" />
                    </div>
                    <div>
                      <div className="text-xs text-spa-gray font-sans">{t('Email')}</div>
                      <div className="font-sans font-medium text-spa-charcoal">{contactInfo.email}</div>
                    </div>
                  </a>
                )}
                {contactInfo.address && (
                  <a
                    href={contactInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-full bg-spa-beige flex items-center justify-center group-hover:bg-spa-teal/10 transition-colors shrink-0">
                      <MapPin size={18} className="text-spa-teal" />
                    </div>
                    <div>
                      <div className="text-xs text-spa-gray font-sans">{t('Adresse')}</div>
                      <div className="font-sans font-medium text-spa-charcoal group-hover:text-spa-teal transition-colors">
                        {contactInfo.address}
                      </div>
                    </div>
                  </a>
                )}

                {/* Opening hours */}
                {contactInfo.openingHours.some(h => h.hours) && (
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-spa-beige flex items-center justify-center shrink-0">
                      <Clock size={18} className="text-spa-teal" />
                    </div>
                    <div>
                      <div className="text-xs text-spa-gray font-sans mb-1">{t('Horaires')}</div>
                      {contactInfo.openingHours.filter(h => h.hours).map(h => (
                        <div key={h.day} className="font-sans text-spa-charcoal text-sm">
                          <span className="font-medium">{t(h.day)} :</span> {h.hours}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Social */}
                {(contactInfo.facebook || contactInfo.instagram) && (
                  <div className="flex gap-3 pt-2">
                    {contactInfo.facebook && (
                      <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-spa-beige hover:bg-spa-teal hover:text-white text-spa-teal flex items-center justify-center transition-colors">
                        <FbIcon />
                      </a>
                    )}
                    {contactInfo.instagram && (
                      <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-spa-beige hover:bg-spa-teal hover:text-white text-spa-teal flex items-center justify-center transition-colors">
                        <IgIcon />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
            </div>

            {/* Map section */}
            {contactInfo.address ? (
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <iframe
                  title={t('Localisation Houda Yasmine Marina & Spa')}
                  src={contactInfo.mapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-spa-charcoal font-sans text-sm">
                    <MapPin size={16} className="text-spa-teal shrink-0" />
                    <span>{contactInfo.address}</span>
                  </div>
                  <a
                    href={contactInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-xs shrink-0 self-start sm:self-auto"
                  >
                    {t('Voir sur Google Maps')}
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden h-48 bg-spa-beige border-2 border-dashed border-spa-teal/30 flex items-center justify-center">
                <div className="text-center text-spa-gray">
                  <MapPin size={28} className="mx-auto mb-2 text-spa-teal/40" />
                  <p className="font-sans text-sm text-spa-teal/60">{t("Carte disponible après ajout de l'adresse")}</p>
                </div>
              </div>
            )}
          </div>

          {/* ── Reservation form ── */}
          <div>
            <ContactForm preselectedService={preselectedService} />
          </div>
        </div>
      </div>
    </main>
  );
}
