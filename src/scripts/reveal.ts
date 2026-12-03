/**
 * Reveal-on-scroll: fade-in + translateY(10px).
 *
 * Контент по умолчанию видим. Скрывается только при наличии класса `.js`
 * на <html> — он добавляется инлайн-скриптом в BaseLayout, поэтому без JS
 * весь контент остаётся доступным (прогрессивное улучшение).
 */
export function initReveal(): void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

  if (!('IntersectionObserver' in window)) {
    for (const el of elements) el.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );

  for (const el of elements) observer.observe(el);
}