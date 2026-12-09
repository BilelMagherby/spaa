import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { contactInfo } from '../data/contact';
import { useLanguage } from '../i18n';

const FbIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);
const IgIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-spa-tealDark text-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-1 shrink-0">
              <img src="/images/logo.jpg" alt="Logo Houda Yasmine Marina & Spa" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <div className="font-serif font-semibold text-lg leading-tight">Houda Yasmine</div>
              <div className="text-xs text-spa-accent tracking-wider">Marina &amp; Spa</div>
            </div>
          </div>
          <p className="text-sm text-white/70 font-sans">{t('Prenez soin de vous, naturellement.')}</p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-serif font-medium text-base mb-3">{t('Navigation')}</h3>
          <ul className="flex flex-col gap-2">
            {[['/', 'Accueil'], ['/services', 'Services'], ['/contact', 'Contact'], ['/contact', 'Réserver un soin']].map(([to, label]) => (
              <li key={label}>
                <Link to={to} className="text-sm text-white/70 hover:text-white transition-colors font-sans">
                  {t(label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif font-medium text-base mb-3">{t('Contact')}</h3>
          <div className="flex flex-col gap-2 text-sm text-white/70 font-sans">
            {contactInfo.phone && (
              <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="hover:text-white transition-colors">
                📞 {contactInfo.phone}
              </a>
            )}
            {contactInfo.address && (
              <a href={contactInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                📍 {contactInfo.address}
              </a>
            )}
            {contactInfo.email && <span>✉️ {contactInfo.email}</span>}
            {!contactInfo.phone && !contactInfo.address && !contactInfo.email && (
              <span className="italic text-white/40">{t('Coordonnées à compléter')}</span>
            )}
          </div>
          {/* Social */}
          <div className="flex gap-3 mt-4">
            {contactInfo.facebook ? (
              <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <FbIcon />
              </a>
            ) : (
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center opacity-50">
                <FbIcon />
              </span>
            )}
            {contactInfo.instagram ? (
              <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <IgIcon />
              </a>
            ) : (
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center opacity-50">
                <IgIcon />
              </span>
            )}
            {contactInfo.phone ? (
              <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Phone size={16} />
              </a>
            ) : (
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center opacity-50">
                <Phone size={16} />
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50 font-sans">
        © {new Date().getFullYear()} Houda Yasmine Marina &amp; Spa — {t('Tous droits réservés')}
      </div>
    </footer>
  );
}
