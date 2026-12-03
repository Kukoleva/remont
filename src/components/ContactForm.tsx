import { useState } from 'react';
import { site } from '../data/site';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const submit = () => {
    const text = `Здравствуйте! Меня зовут ${name || '—'}. Хочу заказать замер/работу.${message ? ` Что нужно: ${message}.` : ''} Телефон: ${phone || '—'}`;
    window.open(`${site.contacts.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const inputCls =
    'mt-2 w-full rounded-[3px] border border-border-hairline bg-bg-champagne px-4 py-3 text-sm text-text-primary outline-none transition-colors focus:border-accent-gold';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="rounded-[3px] border border-accent-gold/30 bg-bg-elevated p-6 shadow-ql sm:p-8"
    >
      <h3 className="font-display text-xl font-medium text-text-deep">Заявка на замер</h3>
      <p className="mt-1 text-xs text-text-muted">Отвечу в течение часа в рабочее время.</p>

      <label className="mt-5 block text-sm font-medium text-text-deep" htmlFor="cf-name">
        Ваше имя
      </label>
      <input
        id="cf-name"
        className={inputCls}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Как к вам обращаться"
      />

      <label className="mt-4 block text-sm font-medium text-text-deep" htmlFor="cf-phone">
        Телефон
      </label>
      <input
        id="cf-phone"
        className={inputCls}
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+375 (__) ___-__-__"
        required
      />

      <label className="mt-4 block text-sm font-medium text-text-deep" htmlFor="cf-msg">
        Что нужно сделать?
      </label>
      <textarea
        id="cf-msg"
        className={`${inputCls} min-h-24 resize-y`}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Например: косметический ремонт 1-комнатной"
      />

      <button
        type="submit"
        className="mt-6 w-full rounded-[3px] border border-accent-gold bg-text-primary px-4 py-3.5 text-sm font-medium text-bg-champagne transition-colors hover:bg-dark-2"
      >
        Отправить в WhatsApp →
      </button>
      <p className="mt-3 text-[11px] leading-relaxed text-text-muted">
        Заявка формируется в WhatsApp — ничего не публикуется. Бесплатно и ни к чему не обязывает.
      </p>
    </form>
  );
}