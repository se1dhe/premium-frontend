import {
  Activity,
  AudioLines,
  Bot,
  Check,
  Clock3,
  CloudDownload,
  Crown,
  Database,
  Gauge,
  Globe2,
  HardDriveDownload,
  History,
  Layers3,
  Link2,
  LockKeyhole,
  Play,
  Radio,
  Receipt,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  WalletCards,
  Zap,
} from "lucide-react";

export type PageId = "home" | "file" | "cabinet" | "pricing" | "admin";

export const navigation: { id: PageId; label: string; caption: string }[] = [
  { id: "home", label: "Главная", caption: "ссылка → превью → файл" },
  { id: "file", label: "Файл", caption: "страница скачивания" },
  { id: "cabinet", label: "Кабинет", caption: "история · лимиты · оплата" },
  { id: "pricing", label: "Прайс", caption: "Free · Plus · Pro" },
  { id: "admin", label: "Админка", caption: "очереди · пользователи · защита" },
];

export const platformLogos = [
  { name: "YouTube", code: "YT", tone: "red" },
  { name: "TikTok", code: "TK", tone: "cyan" },
  { name: "Instagram", code: "IG", tone: "violet" },
  { name: "Facebook", code: "FB", tone: "blue" },
  { name: "X", code: "X", tone: "mono" },
  { name: "Twitch", code: "TW", tone: "violet" },
  { name: "Vimeo", code: "VM", tone: "blue" },
  { name: "SoundCloud", code: "SC", tone: "amber" },
];

export const recentDownloads = [
  {
    title: "Аудиомикс для работы",
    source: "YouTube",
    type: "audio",
    quality: "MP3 · 320kbps",
    size: "58 MB",
    time: "2 мин назад",
    progress: 100,
  },
  {
    title: "Короткое промо-видео",
    source: "TikTok",
    type: "video",
    quality: "720p",
    size: "24 MB",
    time: "11 мин назад",
    progress: 100,
  },
  {
    title: "Фрагмент подкаста",
    source: "Twitch",
    type: "video",
    quality: "1080p",
    size: "1.4 GB",
    time: "26 мин назад",
    progress: 67,
  },
  {
    title: "Голосовая заметка",
    source: "SoundCloud",
    type: "audio",
    quality: "MP3",
    size: "17 MB",
    time: "38 мин назад",
    progress: 100,
  },
];

export const commandMetrics = [
  { label: "В очереди", value: "07", icon: Clock3, hint: "активных задач" },
  { label: "Среднее время", value: "8.4s", icon: Gauge, hint: "до готового файла" },
  { label: "Ссылки на скачивание", value: "2.1%", icon: Link2, hint: "большие файлы" },
  { label: "Успешные загрузки", value: "99.2%", icon: ShieldCheck, hint: "за сутки" },
];

export const downloadStages = [
  { label: "Ссылка принята", progress: 100 },
  { label: "", progress: 100 },
  { label: "Выбор качества", progress: 74 },
  { label: "Файл в Telegram", progress: 42 },
];

export const features = [
  {
    icon: Link2,
    title: "Вставка ссылки",
    text: "Пользователь вставляет URL, интерфейс определяет платформу, тип контента и доступные форматы.",
  },
  {
    icon: Play,
    title: "Живое превью",
    text: "Видео или аудио не важно: карточка показывает обложку, длительность, источник, качество и действие.",
  },
  {
    icon: CloudDownload,
    title: "Доставка без лишних шагов",
    text: "Пользователь получает файл там, где начал путь. Если ресурс слишком большой — появляется аккуратная защищённая ссылка.",
  },
  {
    icon: History,
    title: "Лента ресурсов",
    text: "История последних скачиваний синхронизируется между ботом и сайтом.",
  },
  {
    icon: WalletCards,
    title: "Подписки",
    text: "Free, Plus и Pro: лимиты, очередь, качество и история загрузок.",
  },
  {
    icon: Bot,
    title: "Бот + сайт",
    text: "Один продукт: Telegram-бот, личный кабинет, оплата и админка.",
  },
];

export const cabinetCards = [
  { icon: Crown, title: "Текущий план", value: "Plus", note: "активен до 18 июня" },
  { icon: HardDriveDownload, title: "Загрузки сегодня", value: "14 / 20", note: "лимит обновится ночью" },
  { icon: Receipt, title: "Бонусы", value: "+6", note: "за приглашённых друзей" },
  { icon: LockKeyhole, title: "Telegram Login", value: "подтверждён", note: "@telonyx_user" },
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    caption: "проверить продукт",
    features: ["3 загрузки в день", "до 480p", "обычная очередь", "история в кабинете"],
  },
  {
    name: "Plus",
    price: "$2.99",
    caption: "лучший старт",
    accent: true,
    features: ["20 загрузок в день", "до 720p", "приоритетная очередь", "бонусы за рефералов", "быстрая ссылка для больших файлов"],
  },
  {
    name: "Pro",
    price: "$6.99",
    caption: "максимальный режим",
    features: ["высокие лимиты", "до 1080p / best", "самая быстрая очередь", "расширенная история", "ранний доступ"],
  },
];

export const adminRows = [
  { id: "wrk-01", module: "обработчик загрузок", state: "работает", load: "41%", icon: Activity },
  { id: "q-main", module: "главная очередь", state: "стабильно", load: "17%", icon: Layers3 },
  { id: "redis-cache", module: "кэш превью", state: "прогрет", load: "64%", icon: Database },
  { id: "abuse-guard", module: "защита от злоупотреблений", state: "чисто", load: "03%", icon: ShieldCheck },
];

export const adminFeed = [
  { time: "09:41", text: "Большой файл отправлен на защищённую страницу скачивания", icon: Radio },
  { time: "09:38", text: "Кэш превью обновлён для YouTube", icon: Sparkles },
  { time: "09:31", text: "Пользователь Plus переведён в приоритетную очередь", icon: Users },
  { time: "09:22", text: "Файл отправлен в Telegram за 11.2s", icon: Zap },
];

export const icons = { Video, AudioLines, Check, Globe2 };


export type AdminSectionId =
  | "overview"
  | "users"
  | "downloads"
  | "payments"
  | "banners"
  | "queues"
  | "broadcast"
  | "settings";

export const adminSections: { id: AdminSectionId; label: string; description: string }[] = [
  { id: "overview", label: "Обзор", description: "ритм · рост · состояние" },
  { id: "users", label: "Пользователи", description: "аккаунты · доступ · доверие" },
  { id: "downloads", label: "Загрузки", description: "история · качество · доставка" },
  { id: "payments", label: "Платежи", description: "оплаты · чеки · планы" },
  { id: "banners", label: "Баннеры", description: "акции · экраны · витрина" },
  { id: "queues", label: "Очереди", description: "линии · нагрузка · повторы" },
  { id: "broadcast", label: "Рассылки", description: "аудитории · тексты · запуск" },
  { id: "settings", label: "Настройки", description: "правила · языки · стиль" },
];

export const adminKpis = [
  { label: "Новые пользователи", value: "1 284", delta: "+18.6%", tone: "green" },
  { label: "Посещения web", value: "8 931", delta: "+11.2%", tone: "green" },
  { label: "Загрузки", value: "42 705", delta: "+24.9%", tone: "green" },
  { label: "Пополнения", value: "$1 862", delta: "+9.4%", tone: "green" },
];

export const adminCharts = {
  users: [18, 24, 22, 31, 42, 36, 48, 57, 52, 66, 74, 83],
  visits: [44, 51, 48, 59, 62, 68, 71, 84, 79, 91, 96, 112],
  downloads: [82, 96, 91, 108, 119, 137, 128, 151, 166, 158, 182, 197],
  revenue: [12, 18, 15, 22, 28, 24, 31, 34, 39, 45, 42, 51],
};

export const adminUsers = [
  { user: "@alex_media", plan: "Plus", downloads: "18/20", spent: "$2.99", status: "активен", joined: "сегодня" },
  { user: "@den_video", plan: "Pro", downloads: "67/∞", spent: "$16.97", status: "активен", joined: "2 дня" },
  { user: "@test_queue", plan: "Free", downloads: "3/3", spent: "$0", status: "лимит", joined: "5 дней" },
  { user: "@spam_probe", plan: "Free", downloads: "0/3", spent: "$0", status: "заблокирован", joined: "8 дней" },
];

export const adminDownloads = [
  { source: "YouTube", title: "Длинный выпуск подкаста", format: "MP3", status: "готово", route: "Telegram", time: "09:44" },
  { source: "TikTok", title: "Короткое промо", format: "720p", status: "готово", route: "Telegram", time: "09:39" },
  { source: "Twitch", title: "Фрагмент стрима", format: "1080p", status: "ссылка", route: "страница", time: "09:33" },
  { source: "Instagram", title: "Архив истории", format: "MP4", status: "повтор", route: "обработчик 02", time: "09:28" },
];

export const adminPayments = [
  { user: "@alex_media", method: "Telegram Stars", amount: "$2.99", plan: "Plus", status: "оплачено" },
  { user: "@den_video", method: "USDT TRC20", amount: "$6.99", plan: "Pro", status: "оплачено" },
  { user: "@media_ops", method: "инвойс", amount: "$2.99", plan: "Plus", status: "ожидает" },
];

export const adminBanners = [
  { title: "PLUS на 1 день", place: "Главная · ограничение", ctr: "8.4%", status: "активен" },
  { title: "5 друзей → Plus 3 дня", place: "Кабинет · рефералы", ctr: "11.7%", status: "активен" },
  { title: "Pro качество 1080p", place: "Превью · выбор качества", ctr: "6.2%", status: "черновик" },
];

export const adminQueueLanes = [
  { lane: "Plus приоритет", waiting: 2, load: 34, worker: "обработчик 01", state: "работает" },
  { lane: "Pro приоритет", waiting: 0, load: 19, worker: "обработчик 02", state: "работает" },
  { lane: "Free очередь", waiting: 7, load: 68, worker: "обработчик 03", state: "занят" },
  { lane: "Сайт для больших файлов", waiting: 3, load: 41, worker: "обработчик 04", state: "стабильно" },
];


export const fileDownloadMock = {
  id: "dl_8KATANA_2941",
  token: "tlnx-secure-8f42",
  title: "Файл готов к скачиванию",
  source: "YouTube",
  author: "TelOnyx",
  format: "MP4",
  quality: "720p",
  size: "184 MB",
  duration: "12:48",
  expiresIn: "09:42",
  status: "готово",
  thumbnail: "превью создано",
  delivery: "Страница скачивания",
  note: "Файл готов к скачиванию.",
};

export const fileDownloadSteps = [
  { label: "Превью", status: "done" },
  { label: "Обработка", status: "done" },
  { label: "Файл", status: "done" },
  { label: "Ссылка", status: "активен" },
];

export const relatedFiles = [
  { title: "Аудиоверсия", meta: "MP3 · 18 MB", state: "доступно" },
  { title: "Ниже качество", meta: "480p · 96 MB", state: "доступно" },
  { title: "Исходное превью", meta: "обложка · данные файла", state: "сохранено" },
];
