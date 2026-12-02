// Central place for facts used across the site. Edit here, not in page files.
export const site = {
  name: 'Sunny Raye',
  url: 'https://musicbysunny.com',
  tagline: 'Live acoustic music for the moments that matter.',
  shortDesc:
    'Bay Area singer and acoustic guitarist playing soul, R&B, jazz standards, Motown and pop for weddings, wineries, restaurants and private events.',
  songCount: '300+',
  years: '20+',
  area: 'San Francisco Bay Area',
  instagram: 'https://www.instagram.com/sunnyrayemusic/',
  tiktok: 'https://www.tiktok.com/@sunnyrayemusic',
  youtube: 'https://www.youtube.com/@sunnyrayemusic',
  spotify: 'https://open.spotify.com/search/Songs%20from%20the%20Beginning%20Sunny',
};

export const nav = [
  { href: '/events', label: 'Events' },
  { href: '/sunny-and-pops', label: 'Sunny & Pops' },
  { href: '/repertoire', label: 'Songs' },
  { href: '/watch', label: 'Watch' },
  { href: '/about', label: 'About' },
];

// YouTube videos already on the current site. Titles to confirm with Sunny.
export const videos = {
  reel: { id: 'clS9mLU3LOk', title: 'Night and Day (acoustic jazz cover)' },
  more: [
    { id: 't79c2xyPBPI', title: 'American Boy (acoustic R&B cover)' },
    { id: 'uFARZO-r9gM', title: 'Live performance' },
    { id: 'ZhRNCeKospk', title: 'Sunny & Pops' },
  ],
};

export const testimonials = [
  {
    quote:
      'Her voice is mesmerizing, and she has an incredible ability to connect with the emotions of the moment. Each song was performed with such passion and authenticity, leaving our guests in awe.',
    name: 'Julie M.',
    place: 'Redwood City',
    event: 'Wedding ceremony',
  },
  {
    quote:
      'She came to my venue walkthrough and asked all the right questions. On the day, she knew exactly when to start as everyone walked down the aisle. I had no worries working with her.',
    name: 'Alyssa R.',
    place: 'Woodside',
    event: 'Wedding ceremony & cocktail hour',
  },
  {
    quote:
      'I couldn’t have chosen better from the musicians I reviewed. Sunny is a consummate professional. She took requests from the audience and made our celebration a rousing success.',
    name: 'Cathy M.',
    place: 'Palo Alto',
    event: 'Birthday party',
  },
  {
    quote:
      'Sunny was super flexible. She let us pick songs for her set and offered to learn new ones before our reception. We got so many compliments from our guests.',
    name: 'Chana & Viri',
    place: '',
    event: 'Wedding reception',
  },
];

export const events = [
  {
    slug: 'weddings',
    title: 'Weddings',
    img: 'wedding-first-dance',
    short: 'Ceremony, cocktail hour and reception.',
    body: 'From garden ceremonies to cocktail hours, Sunny has played weddings across the Bay Area. She’ll meet with you ahead of time to plan your processional, your first-dance song and anything else that matters, then come to the walkthrough if you’d like. On the day, she watches for her cues so you don’t have to.',
    points: ['Custom processional and recessional', 'Learns special requests', 'Venue walkthrough available', 'Solo or with Pops on piano'],
  },
  {
    slug: 'wineries-restaurants',
    title: 'Wineries & Restaurants',
    img: 'winery-lawn',
    short: 'Easy, warm background music that guests notice.',
    body: 'For tasting rooms and dining rooms, Sunny keeps the volume right and the mood relaxed: Norah Jones and Sade during dinner, a little more Stevie Wonder and Motown as the evening loosens up. You can catch her the first Friday of every month at La Lanterna in San Mateo.',
    points: ['Reads the room and adjusts volume', 'Recurring dates welcome'],
  },
  {
    slug: 'private-parties',
    title: 'Private Parties',
    img: 'portrait-smile',
    short: 'Birthdays, anniversaries and backyard gatherings.',
    body: 'Sunny takes requests, gets people singing along and knows when to keep it low so the conversation can carry. Send her a few of the guest of honor’s favorite songs and she’ll build the set around them.',
    points: ['Takes live requests', 'Sing-along favorites', 'Indoor or outdoor'],
  },
  {
    slug: 'corporate',
    title: 'Corporate Events',
    img: 'portrait-path',
    short: 'Receptions, holiday parties and client dinners.',
    body: 'Polished, reliable and easy to work with. Sunny arrives early, sets up quietly and plays a set that fits the room, from a jazz-standards reception to an upbeat holiday party.',
    points: ['Professional, on-time setup', 'Holiday repertoire'],
  },
  {
    slug: 'hotels',
    title: 'Hotels & Lounges',
    img: 'singing-path-wide',
    short: 'Lobby, lounge and patio music.',
    body: 'Jazz standards, bossa nova and soulful covers that make a lobby or patio feel like somewhere guests want to stay.',
    points: ['Jazz and bossa nova sets', 'Flexible set lengths'],
  },
  {
    slug: 'senior-communities',
    title: 'Retirement Communities',
    img: 'smile-closeup',
    short: 'Songs your residents grew up with.',
    body: 'Sinatra, Ella, the Beatles, Motown and Carole King: music that brings back memories and gets residents singing along. Sunny loves these shows, and it shows.',
    points: ['Classics from the 1940s to the 1970s', 'Interactive and warm', 'Monthly residencies welcome'],
  },
];
