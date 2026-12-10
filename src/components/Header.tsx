import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Calendar } from 'lucide-react';
import { useLanguage, type Language } from '../i18n';

const BrandLogo = () => (
  <img
    src="/images/logo.jpg"
    alt="Logo Houda Yasmine Marina & Spa"
    className="w-11 h-11 object-contain rounded-lg"
  />
);



const serviceDropdownItems = [
  { label: 'Rituels Traditionnels', to: '/services#rituels' },
  { label: 'Soins Esthétiques', to: '/services#soins' },
  { label: 'Massages', to: '/services#massages' },
  { label: 'Cures Bien-être', to: '/services#cures' },
];

function LanguageDropdown() {
  const { language, setLanguage, t } = useLanguage();
  const languages: { code: Language; label: string }[] = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Russian' },
    { code: 'ar', label: 'Arabic' },
  ];

  return (
    <select
      value={language}
      onChange={(event) => setLanguage(event.target.value as Language)}
      aria-label={t('Language')}
      className="w-full md:w-auto rounded-full border border-spa-teal/30 bg-white px-3 py-2 text-xs font-medium text-spa-charcoal outline-none transition-colors focus:border-spa-teal"
    >
      {languages.map(({ code, label }) => (
        <option key={code} value={code}>{label}</option>
      ))}
    </select>
  );
}

export default function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDropClick = (to: string) => {
    setDropOpen(false);
    setMenuOpen(false);
    const [path, hash] = to.split('#');
    navigate(path);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 py-3'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setMenuOpen(false)}>
          <BrandLogo />
          <div className="leading-tight">
            <div className="font-serif font-semibold text-spa-teal text-lg leading-none">Houda Yasmine</div>
            <div className="font-sans text-xs text-spa-gray tracking-wider">Marina &amp; Spa</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-4 py-1.5 rounded-full text-sm font-sans font-medium transition-colors ${
                isActive ? 'bg-spa-teal text-white' : 'text-spa-charcoal hover:text-spa-teal'
              }`
            }
          >
            {t('Accueil')}
          </NavLink>

          {/* Services with dropdown */}
          <div className="relative" onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}>
            <button
              className="flex items-center gap-1 text-sm font-sans font-medium text-spa-charcoal hover:text-spa-teal transition-colors"
              onClick={() => navigate('/services')}
            >
              {t('Services')} <ChevronDown size={14} className={`transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                {serviceDropdownItems.map((item) => (
                  <button
                    key={item.to}
                    onClick={() => handleDropClick(item.to)}
                    className="w-full text-left px-4 py-2.5 text-sm font-sans text-spa-charcoal hover:bg-spa-beige hover:text-spa-teal transition-colors"
                  >
                    {t(item.label)}
                  </button>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-sm font-sans font-medium transition-colors ${
                isActive ? 'text-spa-teal' : 'text-spa-charcoal hover:text-spa-teal'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        <div className="hidden md:block">
          <LanguageDropdown />
        </div>

        {/* CTA button */}
        <Link
          to="/contact"
          className="hidden md:inline-flex btn-primary text-xs"
          onClick={() => setMenuOpen(false)}
        >
          <Calendar size={14} />
          {t('Réserver un soin')}
        </Link>

        {/* Hamburger */}
        <button
          className="md:hidden text-spa-charcoal p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t('Menu')}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mobile-menu-enter bg-white border-t border-gray-100 shadow-lg px-4 py-4 flex flex-col gap-3">
          <LanguageDropdown />
          <NavLink to="/" end onClick={() => setMenuOpen(false)} className="py-2 font-sans font-medium text-spa-charcoal hover:text-spa-teal">
            {t('Accueil')}
          </NavLink>
          <div>
            <div className="py-2 font-sans font-medium text-spa-charcoal">{t('Services')}</div>
            <div className="pl-4 flex flex-col gap-2">
              {serviceDropdownItems.map((item) => (
                <button
                  key={item.to}
                  onClick={() => handleDropClick(item.to)}
                  className="text-left py-1.5 text-sm text-spa-gray hover:text-spa-teal"
                >
                  {t(item.label)}
                </button>
              ))}
            </div>
          </div>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)} className="py-2 font-sans font-medium text-spa-charcoal hover:text-spa-teal">
            {t('Contact')}
          </NavLink>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="btn-primary justify-center mt-2">
            <Calendar size={14} /> {t('Réserver un soin')}
          </Link>
        </div>
      )}
    </header>
  );
}
