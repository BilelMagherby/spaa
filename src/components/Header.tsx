import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Calendar } from 'lucide-react';

const LotusIcon = () => (
  <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 52C32 52 12 42 12 26C12 18 18 12 26 12C28.5 12 30.8 12.8 32.7 14.2C34.6 12.8 36.9 12 39.4 12C47.4 12 53.4 18 53.4 26C53.4 42 32 52 32 52Z" fill="#1a8c82" opacity="0.2"/>
    <path d="M32 52C32 52 20 44 16 34C18 36 22 38 26 38C28 38 30 37.4 31.5 36.2C33 37.4 35 38 37 38C41 38 45 36 47 34C43 44 32 52 32 52Z" fill="#1a8c82" opacity="0.5"/>
    <path d="M32 50C32 50 24 42 20 32C22 33 25 34 28 33.5C29.5 33.2 31 32.5 32 31.5C33 32.5 34.5 33.2 36 33.5C39 34 42 33 44 32C40 42 32 50 32 50Z" fill="#1a8c82"/>
    <circle cx="32" cy="30" r="4" fill="#1a8c82"/>
  </svg>
);



const serviceDropdownItems = [
  { label: 'Rituels Traditionnels', to: '/services#rituels' },
  { label: 'Soins Esthétiques', to: '/services#soins' },
  { label: 'Massages', to: '/services#massages' },
  { label: 'Cures Bien-être', to: '/services#cures' },
];

export default function Header() {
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
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setMenuOpen(false)}>
          <LotusIcon />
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
            Accueil
          </NavLink>

          {/* Services with dropdown */}
          <div className="relative" onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}>
            <button
              className="flex items-center gap-1 text-sm font-sans font-medium text-spa-charcoal hover:text-spa-teal transition-colors"
              onClick={() => navigate('/services')}
            >
              Services <ChevronDown size={14} className={`transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                {serviceDropdownItems.map((item) => (
                  <button
                    key={item.to}
                    onClick={() => handleDropClick(item.to)}
                    className="w-full text-left px-4 py-2.5 text-sm font-sans text-spa-charcoal hover:bg-spa-beige hover:text-spa-teal transition-colors"
                  >
                    {item.label}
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

        {/* CTA button */}
        <Link
          to="/contact"
          className="hidden md:inline-flex btn-primary text-xs"
          onClick={() => setMenuOpen(false)}
        >
          <Calendar size={14} />
          Réserver un soin
        </Link>

        {/* Hamburger */}
        <button
          className="md:hidden text-spa-charcoal p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mobile-menu-enter bg-white border-t border-gray-100 shadow-lg px-4 py-4 flex flex-col gap-3">
          <NavLink to="/" end onClick={() => setMenuOpen(false)} className="py-2 font-sans font-medium text-spa-charcoal hover:text-spa-teal">
            Accueil
          </NavLink>
          <div>
            <div className="py-2 font-sans font-medium text-spa-charcoal">Services</div>
            <div className="pl-4 flex flex-col gap-2">
              {serviceDropdownItems.map((item) => (
                <button
                  key={item.to}
                  onClick={() => handleDropClick(item.to)}
                  className="text-left py-1.5 text-sm text-spa-gray hover:text-spa-teal"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)} className="py-2 font-sans font-medium text-spa-charcoal hover:text-spa-teal">
            Contact
          </NavLink>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="btn-primary justify-center mt-2">
            <Calendar size={14} /> Réserver un soin
          </Link>
        </div>
      )}
    </header>
  );
}
