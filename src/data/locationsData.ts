import { StoreLocation, ReviewItem } from '../types';

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'senopati',
    name: 'Senopati Flagship',
    tag: 'The OG Kitchen',
    tagColor: 'secondary',
    city: 'jakarta',
    address: 'Jl. Senopati No. 82, Jakarta Selatan',
    hours: '11:00 - 02:00',
    seats: '36 indoor • 12 outdoor',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAWoAGIM307N7wFH09dEcyPBJG47Imnf0oy0F8cifZBlvImz1SCNZ1KyeVuP28NDA0PcyIOB2yk8w-zU_i9zXDyWnLM45gbtuiF6yB7uJNOvf5ZzTg6Srlhe6s7SCsoZk-Q_8X7zrz8Wk7SOSRL1QNvi369MBwzipLIMzPbXePUoVQugUE1hcMkduuIk7oUH1R3TdeMe38FjzOykI-VesvnixKP01UofEvQ5-zGoMP89lu_sk5hylCM',
    mapQuery: 'burgerzonk Senopati Jakarta',
  },
  {
    id: 'kemang',
    name: 'Kemang Smash Lab',
    tag: 'Drive-Thru Ready',
    city: 'jakarta',
    address: 'Jl. Kemang Raya No. 14A, Jakarta',
    hours: '11:00 - 03:00',
    seats: '48 indoor • Terrace lounge',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAHr2WUPKzcp3IzCODWfUXrsRa4CzQ2dsWmkdCEehsKZkOx4FqdPyG3EBq-0MRkkFOQop72ojBgB6nHY3PoBBOTP39FuYziFqxu5CsR1a1Ii-B7qAuFqsQngya5aloIqoTZbb5QDhExq2ryU323Oh5qJbBk5Esbj38sq6edCZ426WrW6UFixjnL8ZcMGOK5kcA56R00jnSi7rbDWfXK2NO_51C2SliTQQPgrgtIiDAEbP623LxLuBX_',
    mapQuery: 'burgerzonk Kemang Jakarta',
  },
  {
    id: 'pik',
    name: 'PIK Seaside Hub',
    tag: 'Sea View Patio',
    city: 'jakarta',
    address: 'Golf Island Promenade #19, PIK, JKT',
    hours: '10:00 - 00:00',
    seats: '54 patio • Beer tap room',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAllesCaHFW7IGfXSYTFL3DshGIgBbSh4OFX-zgejGxT3cx3sxqxM8FTZ0uf_QJIeJX8kWaY5WkgR75OrV3si1sKyYAQ9S9BYZg5dCVOrz8QjN5Q1hZOVDFPRgNtiEIeVy3sct8M8vsntOucRfX3iToc254wrKyPEsn8oVydC7Cn_ItOLOk6uiVmaHpkNjG_vm6oaSE-NgthHF95FS0aiDYa1HvwWGuiCvYJ2ljvjvnuNd-hU4Qmyg6',
    mapQuery: 'burgerzonk PIK Golf Island',
  },
  {
    id: 'canggu',
    name: 'Canggu Sunset Bar',
    tag: 'Island Post',
    tagColor: 'tertiary',
    city: 'bali',
    address: 'Jl. Batu Bolong No. 58, Canggu, Bali',
    hours: '12:00 - 01:00',
    seats: 'Open-air sunset garden • DJs',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCtPszxSwfmOY5ev7u0tyo4MR4ASI2HpBylAU5b_1hBK1KBwx1q1XsYSixIA5V4_Lv2dPtitp42hiwouP6e813B9mS9u1j9sfyYnakW_5XXttT5idz4xIeEpAKoBoyea_RXYZoHSkU-8si6vsKhZZFx1FZNgi3NbC7t0AP0_8RsMXqgKeeA0DtYyXeOZuQz6mOdINdYq-4lR3-sWhir9ICl77B4nHp8AEUIP4dQ-v2GNE6SZL7jWeu9',
    mapQuery: 'burgerzonk Batu Bolong Canggu Bali',
  },
];

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Dimas R.',
    role: 'Senopati Regular',
    location: 'Senopati, Jakarta',
    date: 'Yesterday at 11:42 PM',
    rating: 5,
    comment:
      'Ordered the Double Smash Combo with animal fries after a late studio session. Delivered in 20 mins still piping hot with actual crispy edges. Insane consistency.',
    avatarLetter: 'D',
    avatarBg: 'bg-secondary-container text-on-secondary',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Elena K.',
    role: 'Canggu Diner',
    location: 'Canggu, Bali',
    date: '3 days ago',
    rating: 5,
    comment:
      'The milk bun changes the entire burger game. Does not get soggy even when the cheese is flooding out. Best burger on the island without question.',
    avatarLetter: 'E',
    avatarBg: 'bg-primary-container text-on-primary-container',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Rangga Pratama',
    role: 'Verified Eater',
    location: 'Senopati',
    date: '2 days ago',
    rating: 5,
    comment:
      'Hands down the crunchiest lacy smash edges in the entire city. The Zonk Volcano genuinely cleared my sinuses and satisfied every craving. Delivered in 18 minutes flat.',
    avatarLetter: 'R',
    avatarBg: 'bg-secondary-container text-on-secondary',
    verified: true,
  },
  {
    id: 'rev-4',
    author: 'Alya Wardhani',
    role: 'Food Stylist',
    location: 'Kemang',
    date: 'Yesterday',
    rating: 5,
    comment:
      'The Truffle Beast Smash ruined all other burgers for me. The balance between the earthy truffle aioli and the buttery brioche bun is pure perfection. Late night order arrived piping hot!',
    avatarLetter: 'A',
    avatarBg: 'bg-primary-container text-on-primary-container',
    verified: true,
  },
  {
    id: 'rev-5',
    author: 'Bimo Santoso',
    role: 'Burger Reviewer',
    location: 'SCBD',
    date: '4 days ago',
    rating: 5,
    comment:
      'The Smokey Baconator is gigantic. That caramelized beef bacon ribbon combined with the smash patty was absurdly juicy. Packaging kept everything intact without getting soggy!',
    avatarLetter: 'B',
    avatarBg: 'bg-tertiary-container text-on-tertiary-container',
    verified: true,
  },
];
