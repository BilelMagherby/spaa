import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { contactInfo } from '../data/contact';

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

const LotusSmall = () => (
  <svg width="22" height="22" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 52C32 52 12 42 12 26C12 18 18 12 26 12C28.5 12 30.8 12.8 32.7 14.2C34.6 12.8 36.9 12 39.4 12C47.4 12 53.4 18 53.4 26C53.4 42 32 52 32 52Z" fill="currentColor" opacity="0.3"/>
    <path d="M32 50C32 50 24 42 20 32C22 33 25 34 28 33.5C29.5 33.2 31 32.5 32 31.5C33 32.5 34.5 33.2 36 33.5C39 34 42 33 44 32C40 42 32 50 32 50Z" fill="currentColor"/>
    <circle cx="32" cy="30" r="4" fill="currentColor"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-spa-tealDark text-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="text-spa-accent"><LotusSmall /></span>
            <div>
              <div className="font-serif font-semibold text-lg leading-tight">Houda Yasmine</div>
              <div className="text-xs text-spa-accent tracking-wider">Marina &amp; Spa</div>
            </div>
          </div>
          <p className="text-sm text-white/70 font-sans">Prenez soin de vous, naturellement.</p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-serif font-medium text-base mb-3">Navigation</h3>
          <ul className="flex flex-col gap-2">
            {[['/', 'Accueil'], ['/services', 'Services'], ['/contact', 'Contact'], ['/contact', 'Réserver un soin']].map(([to, label]) => (
              <li key={label}>
                <Link to={to} className="text-sm text-white/70 hover:text-white transition-colors font-sans">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif font-medium text-base mb-3">Contact</h3>
          <div className="flex flex-col gap-2 text-sm text-white/70 font-sans">
            {contactInfo.phone && <span>📞 {contactInfo.phone}</span>}
            {contactInfo.address && <span>📍 {contactInfo.address}</span>}
            {contactInfo.email && <span>✉️ {contactInfo.email}</span>}
            {!contactInfo.phone && !contactInfo.address && !contactInfo.email && (
              <span className="italic text-white/40">Coordonnées à compléter</span>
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
        © {new Date().getFullYear()} Houda Yasmine Marina &amp; Spa — Tous droits réservés
      </div>
    </footer>
  );
}
