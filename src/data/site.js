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
  { href: '/watch', label: 'Photos & Videos' },
  { href: '/about', label: 'About' },
  { href: '/sunny-and-pops', label: 'Sunny & Pops' },
];

// YouTube videos already on the current site. Titles to confirm with Sunny.
export const videos = {
  reel: { id: 'uFARZO-r9gM', title: 'Demo reel' },
  more: [
    { id: 'clS9mLU3LOk', title: 'Night and Day (acoustic jazz cover)' },
    { id: 't79c2xyPBPI', title: 'American Boy (acoustic R&B cover)' },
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
      'Having Sunny play during our reception was fantastic. Sunny was amazing and was super flexible. She let us pick songs for her set and offered to learn new songs prior to our reception. We love that Sunny put her twist on songs, which was a great touch. We received lots of compliments about Sunny from our guests. Thanks for being a part of our special day, Sunny!',
    name: 'Chana & Viri',
    place: '',
    event: 'Wedding reception',
  },
];

// Reviews for Sunny & Pops (shown on the Sunny & Pops page). Same format as above.
export const duoTestimonials = [
  {
    quote:
      "I would like to share how great it was having Sunny and Bob playing for our wedding!!! The happiest day of my life needed some live music and I think we made an amazing choice with them!!! Sunny sent me a playlist before the event and asked my husband and I if we had any requests for them to learn, we had some and they played them beautifully. They were on time to set up on the wedding day, and were very communicative to know our needs and to play any songs that our guests requested. We had them for the first 3 hours and they performed old and new romantic songs to make our day even more special. We also received many good comments from our guests and that's why I highly recommend them.",
    name: 'Carolina T.',
    place: 'Foster City',
    event: 'Wedding',
  },  {
    quote:
      'Sunny & Pops played and sang at my husband’s 75th birthday party. We loved their music, and so did our guests. I would recommend them without hesitation. Good music and good people.',
    name: 'Victoria B.',
    place: 'Palo Alto',
    event: '75th birthday party',
  },
];

export const events = [
  {
    slug: 'weddings',
    title: 'Weddings',
    img: 'wedding-couple',
    short: 'Ceremony, cocktail hour and reception.',
    body: 'Ceremony, cocktail hour and reception, planned around the songs that matter to you.',
    points: ['Custom processional and recessional', 'I’ll learn special requests', 'Venue walkthrough available'],
  },
  {
    slug: 'wineries-restaurants',
    title: 'Wineries & Restaurants',
    img: 'winery-lawn',
    short: 'Warm, relaxed music for dinners and tastings.',
    body: 'Relaxed jazz, soul and pop at the right volume. Catch me the first Friday of every month at La Lanterna in San Mateo.',
    points: ['I read the room and adjust the volume', 'Recurring dates welcome'],
  },
  {
    slug: 'private-parties',
    title: 'Private Parties',
    img: 'wedding-ceremony-outdoor',
    short: 'Birthdays, anniversaries and backyard gatherings.',
    body: 'Live requests and sing-along favorites, built around the guest of honor.',
    points: ['Live requests welcome', 'Sing-along favorites', 'Indoor or outdoor'],
  },
  {
    slug: 'corporate',
    title: 'Corporate Events',
    img: 'portrait-path',
    short: 'Receptions, holiday parties and client dinners.',
    body: 'Polished and on time, with my own sound system.',
    points: ['Professional sound system included', 'On-time, quiet setup', 'Holiday repertoire'],
  },
  {
    slug: 'hotels',
    title: 'Hotels & Lounges',
    img: 'winery-patio',
    short: 'Lobby, lounge and patio music.',
    body: 'Jazz standards, bossa nova and soulful covers for lobbies, lounges and patios.',
    points: ['Jazz and bossa nova sets', 'Flexible set lengths'],
  },
  {
    slug: 'senior-communities',
    title: 'Retirement Communities',
    img: 'meadow-bench',
    short: 'Songs your residents grew up with.',
    body: 'Sinatra, Ella, the Beatles and Motown, the songs your residents love.',
    points: ['Classics from the 1940s to the 1970s', 'Interactive and warm', 'Monthly residencies welcome'],
  },
];

// Photo gallery (shown on the Photos & Videos page). [file name, description, photographer credit (optional)]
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
  ['winery-patio', 'Sunny Raye performing on a winery patio'],
  ['studio-session', 'Sunny Raye at a recording session with her guitar'],
  ['meadow-bench', 'Sunny Raye playing guitar on a bench in green hills', 'Olivia Moir'],
  ['bw-portrait', 'Black and white portrait of Sunny Raye with her guitar on her back', 'Olivia Moir'],
  ['meadow-walking', 'Sunny Raye walking through a meadow playing guitar', 'Olivia Moir'],
];
