// Central place for facts used across the site. Edit here, not in page files.
export const site = {
  name: 'Sunny Raye',
  url: 'https://musicbysunny.com',
  tagline: 'Live acoustic music rooted in jazz, soul and pop, for any occasion.',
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
  { href: '/events', label: 'Weddings & Events' },
  { href: '/repertoire', label: 'Songs' },
  { href: '/sunny-and-pops', label: 'Sunny & Pops' },
  { href: '/watch', label: 'Photos & Videos' },
  { href: '/about', label: 'About' },
];

// YouTube videos already on the current site. Titles to confirm with Sunny.
export const videos = {
  reel: { id: 'uFARZO-r9gM', title: 'Demo reel' },
  more: [
    { id: 'clS9mLU3LOk', title: 'Night and Day (acoustic jazz cover)' },
    { id: 't79c2xyPBPI', title: 'American Boy (acoustic R&B cover)' },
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
    img: 'wedding-couple',
    short: 'Ceremony, cocktail hour and reception.',
    body: 'I’ve played weddings all over the Bay Area, from garden ceremonies to cocktail hours. We’ll talk ahead of time about your processional, your first-dance song and anything else that matters, and I’m happy to come to the walkthrough. On the day, I watch for my cues so you don’t have to.',
    points: ['Custom processional and recessional', 'I’ll learn special requests', 'Venue walkthrough available', 'Solo, or with my dad on piano'],
  },
  {
    slug: 'wineries-restaurants',
    title: 'Wineries & Restaurants',
    img: 'winery-lawn',
    short: 'Easy, warm background music that guests notice.',
    body: 'For tasting rooms and dining rooms, I keep the volume right and the mood relaxed: Norah Jones and Sade during dinner, a little more Stevie Wonder and Motown as the evening loosens up. You can catch me the first Friday of every month at La Lanterna in San Mateo.',
    points: ['I read the room and adjust the volume', 'Recurring dates welcome'],
  },
  {
    slug: 'private-parties',
    title: 'Private Parties',
    img: 'wedding-ceremony-outdoor',
    short: 'Birthdays, anniversaries and backyard gatherings.',
    body: 'I take requests, get people singing along and know when to keep it low so the conversation can carry. Send me a few of the guest of honor’s favorite songs and I’ll build the set around them.',
    points: ['Live requests welcome', 'Sing-along favorites', 'Indoor or outdoor'],
  },
  {
    slug: 'corporate',
    title: 'Corporate Events',
    img: 'portrait-path',
    short: 'Receptions, holiday parties and client dinners.',
    body: 'I make the music the easy part of your event. I bring my own sound system, arrive early, set up quietly and play a set that fits the room, from a jazz-standards reception to an upbeat holiday party. Clear communication and on-time setup, every time.',
    points: ['Professional sound system included', 'On-time, quiet setup', 'Holiday repertoire'],
  },
  {
    slug: 'hotels',
    title: 'Hotels & Lounges',
    img: 'winery-patio',
    short: 'Lobby, lounge and patio music.',
    body: 'Jazz standards, bossa nova and soulful covers that make a lobby or patio feel like somewhere guests want to stay.',
    points: ['Jazz and bossa nova sets', 'Flexible set lengths'],
  },
  {
    slug: 'senior-communities',
    title: 'Retirement Communities',
    img: 'sunny-and-pops',
    short: 'Songs your residents grew up with.',
    body: 'Sinatra, Ella, the Beatles, Motown and Carole King: music that brings back memories and gets residents singing along. I love these shows, and I think it shows.',
    points: ['Classics from the 1940s to the 1970s', 'Interactive and warm', 'Monthly residencies welcome'],
  },
];

// Photo gallery (shown on the Photos & Videos page). [file name, description]
export const photos = [
  ['garden-flowers-wide', 'Sunny Raye playing guitar in a garden between flower arrangements'],
  ['smile-closeup', 'Sunny Raye smiling at the microphone'],
  ['portrait-path', 'Sunny Raye with her guitar on a sunny garden path'],
  ['guitar-detail', 'Close-up of Sunny Raye’s hands on her mahogany guitar'],
  ['winery-lawn', 'Sunny Raye singing on a lawn with string lights behind her'],
  ['singing-path-wide', 'Sunny Raye singing in profile, smiling'],
  ['portrait-smile', 'Portrait of Sunny Raye holding her guitar'],
  ['garden-arch-wide', 'Sunny Raye singing beside a floral arch'],
  ['singing-closeup', 'Sunny Raye singing with her eyes closed'],
  ['guitar-hands-wide', 'Sunny Raye playing guitar outdoors'],
  ['wedding-ceremony-outdoor', 'Sunny Raye playing an outdoor wedding ceremony'],
  ['duo-wedding-reception', 'Sunny & Pops performing at a wedding reception'],
  ['winery-patio', 'Sunny Raye performing on a winery patio'],
  ['wedding-first-dance', 'Sunny Raye singing as a couple shares their first dance'],
  ['studio-session', 'Sunny Raye at a recording session with her guitar'],
  ['meadow-bench', 'Sunny Raye playing guitar on a bench in green hills'],
  ['bw-portrait', 'Black and white portrait of Sunny Raye with her guitar on her back'],
  ['meadow-walking', 'Sunny Raye walking through a meadow playing guitar'],
];
