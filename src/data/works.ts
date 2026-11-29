export interface WorkTitle {
  title: string;
  alt: string;
  tag: string;
}

export const workTitles: Record<string, WorkTitle> = {
  'work-1': {
    title: 'Гостиная',
    alt: 'Ремонт квартиры в Гомеле под ключ — гостиная',
    tag: 'Под ключ',
  },
  'work-2': {
    title: 'Комната',
    alt: 'Косметический ремонт квартиры в Гомеле',
    tag: 'Косметический',
  },
  // Добавьте остальные 25 фото по именам файлов, например:
  // 'work-3': { title: 'Ванная', alt: '...', tag: 'Под ключ' },
};
