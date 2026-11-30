import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { allServiceNames } from '../data/services';
import { contactInfo } from '../data/contact';

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

const initialForm: FormData = {
  name: '', phone: '', email: '', service: '', date: '', time: '', message: '',
};

export default function ContactForm({ preselectedService }: { preselectedService?: string }) {
  const [form, setForm] = useState<FormData>({
    ...initialForm,
    service: preselectedService || '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.name.trim())    e.name    = 'Le nom est requis';
    if (!form.phone.trim())   e.phone   = 'Le téléphone est requis';
    else if (!/^[\d\s+\-()]{6,}$/.test(form.phone)) e.phone = 'Numéro invalide';
    if (!form.email.trim())   e.email   = "L'email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide';
    if (!form.service)        e.service = 'Veuillez choisir un service';
    if (!form.date)           e.date    = 'La date est requise';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // WhatsApp submission
    if (contactInfo.whatsapp) {
      const msg = `Bonjour Houda Yasmine Marina & Spa,\n\nNom: ${form.name}\nTéléphone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\nDate souhaitée: ${form.date}${form.time ? '\nHeure: ' + form.time : ''}${form.message ? '\nMessage: ' + form.message : ''}`;
      const url = `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
      setStatus('success');
      setForm(initialForm);
      return;
    }

    // Email fallback
    if (contactInfo.email) {
      const subject = encodeURIComponent(`Réservation – ${form.service}`);
      const body = encodeURIComponent(
        `Nom: ${form.name}\nTéléphone: ${form.phone}\nService: ${form.service}\nDate: ${form.date}\nHeure: ${form.time}\nMessage: ${form.message}`
      );
      window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setForm(initialForm);
      return;
    }

    // No contact info configured yet
    setStatus('error');
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
        <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
        <h3 className="font-serif text-2xl text-green-700 mb-2">Demande envoyée !</h3>
        <p className="text-green-600 font-sans">Nous vous contacterons très prochainement pour confirmer votre rendez-vous.</p>
        <button onClick={() => setStatus('idle')} className="btn-primary mt-6">
          Nouvelle réservation
        </button>
      </div>
    );
  }

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border font-sans text-sm text-spa-charcoal bg-white transition-colors outline-none ${
      errors[field]
        ? 'border-red-400 focus:border-red-500'
        : 'border-gray-200 focus:border-spa-teal'
    }`;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-8 flex flex-col gap-5">
      <h3 className="font-serif text-2xl text-spa-charcoal mb-1">Réserver un soin</h3>

      {status === 'error' && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 items-start text-sm text-amber-800">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>Les informations de contact du spa ne sont pas encore configurées. Veuillez nous contacter directement.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-sans font-medium text-spa-gray mb-1">Nom complet *</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Votre nom" className={inputClass('name')} />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs font-sans font-medium text-spa-gray mb-1">Téléphone *</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+216 XX XXX XXX" className={inputClass('phone')} />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-sans font-medium text-spa-gray mb-1">Email *</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="votre@email.com" className={inputClass('email')} />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-xs font-sans font-medium text-spa-gray mb-1">Service souhaité *</label>
        <select name="service" value={form.service} onChange={handleChange} className={inputClass('service')}>
          <option value="">Choisir un service…</option>
          {allServiceNames.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-sans font-medium text-spa-gray mb-1">Date souhaitée *</label>
          <input name="date" type="date" value={form.date} onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className={inputClass('date')} />
          {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
        </div>
        <div>
          <label className="block text-xs font-sans font-medium text-spa-gray mb-1">Heure souhaitée</label>
          <input name="time" type="time" value={form.time} onChange={handleChange} className={inputClass('time')} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-sans font-medium text-spa-gray mb-1">Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={4}
          placeholder="Questions, demandes particulières…"
          className={`${inputClass('message')} resize-none`} />
      </div>

      <button type="submit" className="btn-primary justify-center py-4 text-sm mt-2">
        <Send size={16} />
        Envoyer ma demande
      </button>
      <p className="text-xs text-spa-gray text-center font-sans">
        * Champs obligatoires. Votre demande sera confirmée par retour.
      </p>
    </form>
  );
}
