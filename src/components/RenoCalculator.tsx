import { useState } from 'react';
import { wa } from '../data/site';

type TypeId = 'cosmetic' | 'capital' | 'designer';

const TYPES: { id: TypeId; label: string; rate: number; desc: string }[] = [
  { id: 'cosmetic', label: 'Косметический', rate: 50, desc: 'обои, покраска, ламинат — без замены коммуникаций' },
  { id: 'capital', label: 'Капитальный', rate: 200, desc: 'стяжка, штукатурка, электрика и сантехника' },
  { id: 'designer', label: 'Дизайнерский', rate: 400, desc: 'работы по дизайн-проекту, нестандартная отделка' },
];

const fmt = (n: number) => n.toLocaleString('ru-RU');

export default function RenoCalculator() {
  const [type, setType] = useState<TypeId>('cosmetic');
  const [area, setArea] = useState('');

  const a = parseFloat(area.replace(',', '.'));
  const valid = Number.isFinite(a) && a > 0;
  const t = TYPES.find((x) => x.id === type) ?? TYPES[0];
  const total = valid ? t.rate * a : 0;

  const cta = wa(`Здравствуйте! Считал на калькуляторе: ${t.label} ремонт${valid ? `, ${fmt(a)} м²` : ''}. Хочу точную смету.`);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <div className="grid gap-3 sm:grid-cols-3">
          {TYPES.map((opt) => {
            const active = type === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setType(opt.id)}
                className={`rounded-[3px] border px-4 py-5 text-left transition-colors ${
                  active ? 'border-accent-gold bg-bg-elevated' : 'border-border-hairline bg-bg-champagne hover:border-text-deep'
                }`}
              >
                <span className="block text-sm font-semibold text-text-deep">{opt.label}</span>
                <span className="mt-2 block font-display text-2xl font-medium text-text-deep">от {opt.rate} BYN/м²</span>
                <span className="mt-1 block text-xs leading-relaxed text-text-muted">{opt.desc}</span>
              </button>
            );
          })}
        </div>

        <label className="mt-8 block text-sm font-medium text-text-deep" htmlFor="rc-area">Площадь квартиры, м²</label>
        <div className="mt-2 flex max-w-xs items-center gap-3">
          <input
            id="rc-area"
            type="number"
            min="0"
            inputMode="decimal"
            placeholder="Например, 45"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full rounded-[3px] border border-border-hairline bg-bg-champagne px-4 py-3 text-sm text-text-primary outline-none transition-colors focus:border-accent-gold"
          />
          <span className="text-sm text-text-muted">м²</span>
        </div>
      </div>

      <div>
        <div className="border border-border-hairline bg-bg-elevated p-8 shadow-ql">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-muted">Ориентировочная стоимость работ</p>
          {valid ? (
            <>
              <p className="mt-4 font-display text-4xl font-medium text-text-deep">от {fmt(total)} BYN</p>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {t.label.toLowerCase()} · {fmt(t.rate)} BYN/м² × {fmt(a)} м²
              </p>
            </>
          ) : (
            <p className="mt-4 text-sm text-text-muted">Введите площадь — расчёт появится сразу.</p>
          )}
          <p className="mt-5 text-xs leading-relaxed text-text-muted">
            Без учёта материалов. Это вилка-ориентир по работам; точную смету назову после бесплатного замера.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={cta}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[3px] border border-accent-gold bg-text-primary px-6 py-3.5 text-sm font-medium text-bg-champagne transition-colors hover:bg-dark-2"
            >
              Получить точную смету →
            </a>
            <a href="/contacts/" className="text-center text-sm font-medium text-text-muted underline decoration-accent-gold decoration-1 underline-offset-4 transition-colors hover:text-text-deep">
              или записаться на бесплатный замер
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}