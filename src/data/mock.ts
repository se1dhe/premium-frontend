export const platforms = [
  'YouTube', 'TikTok', 'Instagram', 'Facebook', 'X', 'VK', 'Twitch', 'Vimeo', 'SoundCloud', 'Reddit'
];

export const downloads = [
  { title: '4K Природа: Горы и озёра', platform: 'YouTube', quality: '720p', size: '420 MB', status: 'Завершено', time: '14:32' },
  { title: 'Lofi Hip Hop Mix 2024', platform: 'YouTube', quality: 'Audio MP3', size: '128 MB', status: 'Завершено', time: '13:58' },
  { title: 'Как путешествовать бюджетно', platform: 'TikTok', quality: '1080p', size: '780 MB', status: 'Готово', time: '12:15' },
  { title: 'Top 10 мест в Европе', platform: 'Instagram', quality: '720p', size: '540 MB', status: 'Очередь', time: '11:44' },
  { title: 'Крутые кадры дрона', platform: 'Vimeo', quality: '4K', size: '1.2 GB', status: 'Ошибка', time: '10:03' }
];

export const adminDownloads = [
  { user: '@user123', platform: 'YouTube', quality: '1080p', size: '780 MB', status: 'Завершено', time: '14:32:18' },
  { user: '@user456', platform: 'TikTok', quality: '720p', size: '342 MB', status: 'Скачивается', time: '14:31:05' },
  { user: '@user789', platform: 'Instagram', quality: '1080p', size: '654 MB', status: 'Обработка', time: '14:30:44' },
  { user: '@user321', platform: 'YouTube', quality: '4K', size: '1.2 GB', status: 'Очередь', time: '14:29:33' },
  { user: '@user654', platform: 'Vimeo', quality: '720p', size: '287 MB', status: 'Ошибка', time: '14:28:12' }
];

export const plans = [
  { name: 'FREE', price: '$0', desc: 'Для знакомства', cta: 'Текущий тариф', features: ['3 загрузки в день', 'Качество до 480p', 'Базовая поддержка', 'Очередь стандартная'], disabled: ['Нет приоритета', 'Нет 1080p/4K'], hot: false },
  { name: 'PLUS', price: '$3.99', desc: 'Популярный', cta: 'Выбрать Plus', features: ['20 загрузок в день', 'Качество до 720p', 'Приоритетная очередь', 'Telegram история', 'Бонусные загрузки'], disabled: ['Качество выше 720p'], hot: true },
  { name: 'PRO', price: '$7.99', desc: 'Максимум', cta: 'Выбрать Pro', features: ['Безлимитные загрузки', '1080p и выше', 'Высокий приоритет', 'Премиум поддержка', 'Доступ ко всем функциям'], disabled: [], hot: false }
];
