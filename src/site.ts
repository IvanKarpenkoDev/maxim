/** Контент сайта — при необходимости замените ссылки и тексты. */

export const site = {
  fullName: 'Макс Терещенко',
  shortName: 'Макс Терещенко',
  role: 'Ведущий мероприятий',
  tagline:
    'Свадьбы, корпоративы и частные события — с тактом, юмором и вниманием к деталям.',
  /** Портрет в шапке: файл в public/ */
  heroImage: '/hero-maks.png',
  /** Тестовые ссылки */
  social: {
    instagram: 'https://www.instagram.com/test_vedushiy_demo/',
    telegram: 'https://t.me/test_vedushiy_demo',
  },
} as const

export const highlights = [
  'Сценарий и подача под формат площадки и аудиторию',
  'Церемония и банкет — единый ритм без «провалов»',
  'Работа с нервозностью гостей и спонтанными моментами',
] as const

export const feeItems = [
  {
    title: 'Проведение',
    text: 'До 6 часов банкета, welcome и основная программа — по договорённости.',
  },
  {
    title: 'Церемония',
    text: 'Если это свадьба — сценарий, репетиция по желанию, микрофон и спокойствие в кадре.',
  },
  {
    title: 'Контент',
    text: 'Развлекательные блоки и вовлечение гостей — готовлю вместе с командой под вашу историю.',
  },
] as const

export const workflow = [
  { step: '01', title: 'Запрос', text: 'Коротко опишите дату, город и формат — отвечу в течение суток.' },
  { step: '02', title: 'Встреча', text: 'Онлайн или лично: собираем вводные, пожелания и «красные линии».' },
  { step: '03', title: 'Договор', text: 'Фиксируем условия, предоплату и сроки по сценарию.' },
  { step: '04', title: 'Подготовка', text: 'Анкета, каталог идей, контрольный созвон перед событием.' },
  { step: '05', title: 'Событие', text: 'На площадке — спокойная координация и живой эфир без перегруза.' },
] as const

/** Превью лежат в public/video-previews/ (копия ваших jpg с понятными именами файлов). */
export const videos = [
  {
    title: 'Интервью на свадьбе',
    url: 'https://clc.li/BtgFh',
    preview: '/video-previews/01-interview-wedding.jpg',
  },
  {
    title: 'Церемония в ураган',
    url: 'https://clc.li/Dyxvt',
    preview: '/video-previews/02-ceremony-hurricane.jpg',
  },
  {
    title: 'Корпоратив Крем Сода',
    url: 'https://clc.li/MGpGe',
    preview: '/video-previews/03-krem-soda.jpg',
  },
  {
    title: 'Встретил ДР на свадьбе',
    url: 'https://clc.li/iTDOx',
    preview: '/video-previews/04-birthday-at-wedding.jpg',
  },
  {
    title: 'Блоггерская вечеринка',
    url: 'https://clc.li/fyqNZ',
    preview: '/video-previews/05-blogger-party.jpg',
  },
  {
    title: 'Звёздный ивент в ГУМе',
    url: 'https://clc.li/UaHNr',
    preview: '/video-previews/06-gum-event.jpg',
  },
] as const

/** Сколько карточек галереи показывать до нажатия «Показать ещё» */
export const galleryInitialVisible = 6
