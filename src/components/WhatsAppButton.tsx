import { useState } from 'react';
import { X, Send } from 'lucide-react';
import { contactInfo } from '../data/contact';
import { useLanguage } from '../i18n';

const WA_NUMBER = contactInfo.whatsapp.replace(/\D/g, ''); // 21629604150

const WhatsAppIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.862L.057 23.885a.5.5 0 00.609.61l6.098-1.498A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.52-5.17-1.428l-.37-.22-3.827.94.973-3.741-.242-.386A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

export default function WhatsAppButton() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const sendMessage = () => {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message || t('Bonjour Houda Yasmine Marina & Spa, je souhaite réserver un soin.'))}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Chat popup */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
          style={{ animation: 'slideUpFade 0.25s ease' }}>
          {/* Header */}
          <div className="bg-[#25D366] px-4 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
              <img src="/images/logo.jpg" alt="Houda Yasmine Marina & Spa" className="w-full h-full object-contain" />
            </div>
            <div className="flex-1">
              <div className="font-sans font-semibold text-white text-sm">Houda Yasmine Marina &amp; Spa</div>
              <div className="text-white/80 text-xs flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-white/60 inline-block"></span>
                {t('Répond rapidement')}
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Message bubble */}
          <div className="bg-[#e5ddd5] px-4 py-4" style={{ minHeight: 100 }}>
            <div className="bg-white rounded-lg rounded-tl-none px-3 py-2 shadow-sm max-w-[85%]">
              <p className="text-spa-charcoal text-xs font-sans leading-relaxed">
                {t('Bonjour 👋 Bienvenue chez Houda Yasmine Marina & Spa !')}<br/>
                {t('Comment pouvons-nous vous aider ?')}
              </p>
              <span className="text-gray-400 text-[10px] float-right mt-1">{t('maintenant')}</span>
            </div>
          </div>

          {/* Input */}
          <div className="bg-white px-3 py-3 flex gap-2 items-end border-t border-gray-100">
            <textarea
              value={message || t('Bonjour Houda Yasmine Marina & Spa, je souhaite réserver un soin.')}
              onChange={e => setMessage(e.target.value)}
              rows={2}
              className="flex-1 text-xs font-sans text-spa-charcoal border border-gray-200 rounded-xl px-3 py-2 resize-none outline-none focus:border-[#25D366] transition-colors"
              placeholder={t('Votre message…')}
            />
            <button
              onClick={sendMessage}
              className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1db954] transition-colors shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={t('Contacter sur WhatsApp')}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center"
      >
        {open ? <X size={24} /> : <WhatsAppIcon />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      <style>{`
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}

