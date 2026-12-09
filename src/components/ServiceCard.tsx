
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n';

interface ServiceCardProps {
  image: string;
  icon?: React.ReactNode;
  title: string;
  description?: string;
  details?: string[];
  hash?: string;
}

export default function ServiceCard({ image, icon, title, description, details, hash }: ServiceCardProps) {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/services');
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="card flex flex-col group">
      <div className="relative overflow-hidden h-48">
        <img src={image} alt={t(title)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {icon && (
          <div className="absolute bottom-3 left-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            {icon}
          </div>
        )}
      </div>
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-serif font-medium text-xl text-spa-charcoal">{t(title)}</h3>
        {description && <p className="text-spa-gray text-sm font-sans leading-relaxed">{t(description)}</p>}
        {details && (
          <p className="text-spa-gray text-xs font-sans">
            {details.map(t).join(' • ')}
          </p>
        )}
        <button
          onClick={handleClick}
          className="btn-outline text-xs mt-auto self-start"
        >
          {t('En savoir plus')} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
