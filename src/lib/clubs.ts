export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

/** One block of nights with the same hours, e.g. Wednesday and Thursday, 23:00 to 04:00. */
export interface OpeningSlot {
  days: Weekday[];
  /** 24-hour clock. A close earlier than the open is the next morning. */
  opens: string;
  /** Left out when the club publishes no closing time: the hours then read "11pm until late" and structured data carries the opening time only. */
  closes?: string;
  /** What is different on these nights, e.g. which floors run. */
  note?: string;
  /** The venue opens only some weeks on these nights: shown in the table, left out of structured data. */
  select?: boolean;
}

export interface Club {
  slug: string;
  name: string;
  shortName: string;
  status: 'open' | 'permanently-closed';
  /** Renamed venues only (still open and bookable; name holds "New (formerly Old)"): the old name people still search for. */
  formerName?: string;
  /** Closed or renamed venues: a plain statement shown at the top of the venue page. */
  closedMessage?: string;
  /** Closed venues: slugs of open venues on this site to suggest instead. */
  alternatives?: string[];
  /**
   * Open venues that changed name: the old name people still search for. Shown in the page title,
   * as a one-line "Formerly X" note under the H1 and as alternateName in structured data.
   * Unlike formerName it does not change the page layout: the venue is a normal open club.
   */
  previousName?: string;
  /** Search result title when the page template's would be too long or miss what people search for (60 characters at most). */
  metaTitle?: string;
  /** Search result description (120 to 155 characters) when `description` is longer or is not written for search results. */
  metaDescription?: string;
  /**
   * Confirmed hours, night by night, for venues whose hours we publish precisely. Drives the
   * opening-hours table on the club page and openingHours in structured data.
   */
  hours?: OpeningSlot[];
  /** Calendar days and times for structured data, when the doors open on the morning after the night named. Defaults to hours. */
  schemaHours?: OpeningSlot[];
  /** One line under the opening-hours table. */
  hoursNote?: string;
  /** Open clubs on this site a short walk away, linked from the club page. */
  nearby?: string[];
  /** Open clubs on this site with their entrance on the same street, linked from the club page with no distance stated. */
  sameStreet?: string[];
  /** How-to-get-in content for venues with a dedicated search lane: a lead answer, extra sections and FAQs. */
  entryGuide?: {
    heading: string;
    lead: string;
    sections: { heading: string; paragraphs: string[] }[];
    faqs: { question: string; answer: string }[];
  };
  /** Alt text by image path, for photos that show a named room. Falls back to a generic line. */
  imageAlt?: Record<string, string>;
  tagline: string;
  description: string;
  longDescription: string;
  address: string;
  area: string;
  areas: string[];
  musicGenres: string[];
  openingNights: string;
  closingTime: string;
  dressCode: string;
  tableMinimum: string;
  crowd: string;
  bestFor: string;
  insiderTip: string;
  whyRanked: string;
  mapUrl: string;
  tonightSuitability: string;
  guestlistRealistic: boolean;
  /** The club runs no guestlist at all (entry by table, or walk-in at the door): no guestlist buttons or offers. */
  noGuestlist?: boolean;
  guestlistNote: string;
  bestForGroups: 'ladies' | 'mixed' | 'high-spenders' | 'all';
  lastMinuteTableFriendly: boolean;
  lastMinuteNote: string;
  heroImage: string;
  cardImage: string;
  galleryImages: string[];
}

// WhatsApp numbers come from Vercel env vars so they can be changed without a code change.
// Set NEXT_PUBLIC_WHATSAPP_TABLE_NUMBER and NEXT_PUBLIC_WHATSAPP_GUESTLIST_NUMBER on Vercel
// (a redeploy is needed after changing them since pages are statically generated).
export const WHATSAPP_TABLE_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_TABLE_NUMBER || '447348644054';
export const WHATSAPP_GUESTLIST_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_GUESTLIST_NUMBER || '447348644054';

// Simple pre-built links for inline CTAs (e.g. blog posts)
export const WHATSAPP_TABLE_LINK = `https://wa.me/${WHATSAPP_TABLE_NUMBER}?text=${encodeURIComponent(
  "Hi, I found you on londonclubstonight.com and I'd like to book a table."
)}`;
export const WHATSAPP_GUESTLIST_LINK = `https://wa.me/${WHATSAPP_GUESTLIST_NUMBER}?text=${encodeURIComponent(
  "Hi, I found you on londonclubstonight.com and I'd like to get on the guestlist."
)}`;

export function getWhatsAppTableUrl(clubName?: string): string {
  const club = clubName ? clubName : '(or open to suggestions)';
  const message = encodeURIComponent(
    `Hi, I found you on londonclubstonight.com and I'd like to book a table. Here are my details:\n\nClub: ${club}\nDate:\nGroup size:\nAny preferences:`
  );
  return `https://wa.me/${WHATSAPP_TABLE_NUMBER}?text=${message}`;
}

export function getWhatsAppGuestlistUrl(clubName?: string): string {
  const club = clubName ? clubName : '(or open to suggestions)';
  const message = encodeURIComponent(
    `Hi, I found you on londonclubstonight.com and I'd like to get on the guestlist. Here are my details:\n\nNight/date:\nClub preference: ${club}\nNumber of girls:\nNumber of guys:\nArrival time:`
  );
  return `https://wa.me/${WHATSAPP_GUESTLIST_NUMBER}?text=${message}`;
}

export const clubs: Club[] = [
  {
    slug: 'tape-london',
    name: 'Tape London',
    shortName: 'Tape',
    status: 'open',
    tagline: 'The celebrity members club where London\'s elite party behind closed doors',
    description: 'Exclusive members club on Hanover Square. Celebrity favourite with a hip-hop focused soundtrack and tables starting from £750.',
    longDescription: `Tape London is the club you hear about but can't easily get into, and that's exactly the point. Tucked away on Hanover Square in the heart of Mayfair, this members club has earned its reputation as one of London's most exclusive nightlife destinations. The crowd is a genuine mix of celebrities, athletes, music industry figures, and high-net-worth individuals who want to party without the usual hassle.

The venue itself is intimate by design. Dark, moody interiors with plush seating and a sound system that does justice to the hip-hop and RnB playlist that dominates most nights. The intimacy is what makes Tape special. You're genuinely likely to be partying next to someone famous, and the smaller capacity means the energy stays concentrated.

Getting in without a booking is extremely difficult. This isn't a club that fills from the queue: the door team are selective about who enters, and having a table reservation or being on a member's guestlist is practically essential. If you're serious about experiencing Tape, book a table. It's the only reliable way in, and with tables starting from £750, you're paying for the privilege of guaranteed entry to one of London's most talked-about rooms.

The music leans heavily into hip-hop, trap, and RnB with the occasional pop crossover when the crowd demands it. The DJs read the room well and the sound system, originally designed for music production, delivers a listening experience that most clubs can't match.`,
    address: '17 Hanover Square, London W1S 1HU',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['Hip-Hop', 'RnB', 'Trap'],
    openingNights: 'Tuesday, Friday, Saturday, Sunday',
    closingTime: '3:45am',
    dressCode: 'Smart and stylish. Think designer: no trainers, no sportswear, no exceptions. Men should wear smart shoes and a well-fitted outfit. Women dress to impress.',
    tableMinimum: '£750',
    crowd: 'Celebrities, music industry, models, high-net-worth. Average age 25 to 40.',
    bestFor: 'A genuine VIP experience where you might party next to genuine A-listers. Hip-hop lovers who want quality sound in an intimate setting.',
    insiderTip: 'Book a table: it\'s the only reliable way in. Tuesday nights tend to have the most celebrity sightings. Arrive before midnight to settle in before the main crowd arrives around 12:30.',
    whyRanked: 'No other club in London delivers this level of exclusivity with this quality of music. If you can get in, it\'s an unforgettable night.',
    mapUrl: 'https://maps.google.com/?q=Tape+London+Hanover+Square',
    tonightSuitability: 'The ultimate spontaneous VIP night: intimate, exclusive, A-list energy. Best with a table booking.',
    guestlistRealistic: false,
    guestlistNote: 'Tape operates as a members club. Table booking is the most reliable route for tonight.',
    bestForGroups: 'high-spenders',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Same-day tables are rare on Fridays and Saturdays. Tuesdays have better last-minute availability.',
    heroImage: '/gallery/images/Tape-1.jpg',
    cardImage: '/gallery/images/Tape-3.jpg',
    galleryImages: ['/gallery/images/Tape-10.jpg', '/gallery/images/Tape-15.jpg', '/gallery/images/Tape-17.jpg', '/gallery/images/Tape-20.jpg', '/gallery/images/TapeFriday041024PartyNextDoor-279.jpg', '/gallery/images/TapeSaturday191024-102.jpg'],
  },
  {
    slug: 'cirque-le-soir',
    name: 'Cirque Le Soir',
    shortName: 'Cirque',
    status: 'open',
    tagline: 'London\'s wildest circus-themed nightclub where entertainment meets mayhem',
    description: 'Circus-themed celebrity hotspot on Ganton Street. Known for outrageous entertainment, fire-breathers, and performers. Hip-hop & RnB. Tables from £800.',
    longDescription: `Cirque Le Soir is unlike anything else in London. Located on Ganton Street in the Carnaby area between Soho and Mayfair, this circus-themed nightclub has been a celebrity magnet since it opened, and one visit will tell you why. This isn't a club that happens to have entertainment on the side. The entertainment IS the experience.

From the moment you walk in, you're surrounded by performers. Contortionists bending between the tables, fire-breathers illuminating the dark room, stilt-walkers moving through the crowd, and performers whose acts would be headline-worthy at any cabaret show. The venue is deliberately dark, deliberately chaotic, and deliberately over-the-top. It's sensory overload in the best possible way.

The music is predominantly hip-hop and RnB, played loud and unapologetic. The DJs know their crowd: this is a party venue, not a listening room, and the energy stays high from doors to close. The celebrity sightings are frequent and genuine; Cirque has hosted everyone from Drake to Rihanna to practically every Premier League footballer.

Entry is challenging without a booking. The club has a strict door policy and a capacity that fills quickly. Table bookings start from £800 and are the most reliable route in. Guestlist is available but competitive: expect to queue and to be assessed by the door team. Mixed groups fare better than all-male parties.

What makes Cirque Le Soir special is the commitment to spectacle. Every night feels like an event. It's not a place for a quiet drink. It's a place where you'll see things you've never seen in a nightclub before and leave with stories you'll be telling for years.`,
    address: '15-21 Ganton Street, London W1F 9BN',
    area: 'Soho',
    areas: ['Soho', 'Central London'],
    musicGenres: ['Hip-Hop', 'RnB'],
    openingNights: 'Monday, Wednesday, Friday, Saturday',
    closingTime: '3:45am',
    dressCode: 'Smart glamorous. Stand out: this isn\'t a club for blending in. Heels and dresses for women, smart tailored looks for men. No casual wear.',
    tableMinimum: '£800',
    crowd: 'Celebrities, influencers, international visitors, birthday groups. Average age 23 to 35.',
    bestFor: 'Anyone who wants a night they\'ll never forget. Birthday celebrations. Groups who want entertainment with their nightlife. Instagram-worthy experiences.',
    insiderTip: 'Saturday nights have the most performers and the biggest production. If it\'s your birthday, the performers will come to your table. Just let the team know when you book.',
    whyRanked: 'Nothing else in London, or arguably the world, delivers this combination of nightclub energy and circus entertainment. It\'s a London institution for a reason.',
    mapUrl: 'https://maps.google.com/?q=Cirque+Le+Soir+London',
    tonightSuitability: 'Perfect for a spontaneous night of spectacle: fire-breathers, performers, and hip-hop. Always an event.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist works well for mixed groups. Message us early in the day for tonight.',
    bestForGroups: 'mixed',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'Same-day tables often available, especially on Wednesdays and Fridays. Saturdays book out faster.',
    heroImage: '/gallery/images/fe4414_e922024731294a3ea658c81cc1c1c77f.jpg',
    cardImage: '/gallery/images/fe4414_7fd0b80992234fc6be62b06ab7d8ccac.jpg',
    galleryImages: ['/gallery/images/fe4414_e8d36bbc2efc4a019f285b39fa00b28f.jpg', '/gallery/images/fe4414_5dd524d974ed4435b62b0b022ff2d04a.jpg', '/gallery/images/fe4414_abfb3ef6a9794a8ab2e27779ebfab3f5.jpg', '/gallery/images/fe4414_423495393edf437d9425d453f03729f1.jpg', '/gallery/images/fe4414_54a8200c73ae49e7a5ee7170777de8bf.jpg', '/gallery/images/fe4414_cb890a122c024a4ab9ebfd0340633155.jpg'],
  },
  {
    slug: 'the-london-reign',
    name: 'The London Reign',
    shortName: 'Reign',
    status: 'open',
    tagline: 'Piccadilly\'s theatrical showclub where dinner meets performance meets late-night revelry',
    description: 'Extravagant showclub on Piccadilly. Aerial acts, performances, and a full dining experience. Tables from £800.',
    longDescription: `The London Reign sits on Piccadilly and brings something genuinely different to London's nightlife. This is a showclub in the truest sense: a venue where world-class entertainment, fine dining, and late-night clubbing converge into a single spectacular evening.

The experience typically starts with dinner. The restaurant serves a polished menu while performers work the room: aerial artists spinning above your table, live vocalists, dancers, and acts that blur the line between nightclub and West End show. As the evening progresses, the dining tables transition and the space transforms into a full nightclub environment with a high-energy DJ taking over.

The venue itself is grand. High ceilings that accommodate the aerial rigging, opulent décor, and a scale that makes other London clubs feel small. The production values are genuinely impressive: lighting, sound, and the quality of performers are all top-tier.

Entry is managed primarily through table bookings and guestlist. Walk-ins are possible but not reliable, particularly on weekends. The door policy is smart and selective. Tables start from £800 and the dinner-plus-club packages offer the best overall experience.

Reign appeals to a broad crowd, from couples celebrating special occasions to corporate groups entertaining clients to birthday parties that want something more memorable than a standard club night. The music shifts from sophisticated dinner accompaniment to mainstream party tracks as the night evolves.`,
    address: '215-217 Piccadilly, London W1J 9HN',
    area: 'Piccadilly',
    areas: ['Piccadilly', 'Central London'],
    musicGenres: ['Open Format', 'Pop', 'RnB'],
    openingNights: 'Tuesday, Thursday, Friday, Saturday',
    closingTime: '4:00am',
    dressCode: 'Smart elegant. This is a venue where people dress up. Suits, cocktail dresses, and heels are the norm. No casual or streetwear.',
    tableMinimum: '£800',
    crowd: 'Mixed: couples, corporate groups, birthday celebrations, international visitors. Average age 25 to 45.',
    bestFor: 'Special occasions where you want dinner and clubbing in one venue. Corporate entertaining. Anyone who appreciates theatrical production in their nightlife.',
    insiderTip: 'Book the dinner-and-club package for the full experience. Arrive early enough for the show: the aerial acts during dinner are the highlight, and you\'ll miss them if you arrive at midnight.',
    whyRanked: 'The combination of fine dining, West End-quality entertainment, and genuine late-night clubbing is unique in London. No other venue pulls off this triple-threat format so well.',
    mapUrl: 'https://maps.google.com/?q=The+London+Reign+Piccadilly',
    tonightSuitability: 'Dinner, show, and club in one venue: ideal for a complete spontaneous evening with built-in entertainment.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist available for the club portion. Dinner-show packages need advance booking.',
    bestForGroups: 'mixed',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'Club-only tables often available same-day. Dinner-show packages usually need 24 hours notice.',
    heroImage: '/gallery/images/DSC_6868.jpg',
    cardImage: '/gallery/images/DSC_6882.jpg',
    galleryImages: ['/gallery/images/DSC_6890.jpg', '/gallery/images/DSC_6895.jpg', '/gallery/images/DSC_6903.jpg', '/gallery/images/DSC_6920.jpg', '/gallery/images/DSC_6932.jpg', '/gallery/images/DSC_6946.jpg'],
  },
  {
    slug: 'rumour-london',
    name: 'Rumour',
    shortName: 'Rumour',
    status: 'open',
    previousName: 'Tabu',
    metaDescription: 'Rumour (formerly Tabu), 1 Dover Street, Mayfair: Wednesday to Saturday, 11pm to 4am, 18+. A ladies\' guestlist free to £20 and booths from £1,000.',
    tagline: 'One intimate booth room at 1 Dover Street, Mayfair: red velvet, no cameras, Wednesday to Saturday until 4am',
    description: 'Rumour (formerly Tabu) is an intimate booth club at 1 Dover Street in Mayfair, open Wednesday to Saturday from 11pm to 4am. Open-format hip hop, RnB and house, a ladies\' guestlist and booths from £1,000. Book on WhatsApp.',
    longDescription: `Rumour (formerly Tabu) is the booth club at 1 Dover Street in Mayfair, open Wednesday, Thursday, Friday and Saturday from 11pm to 4am. The Tabu name has gone: same ownership, full rebrand, new design and a new concept. Dover Street sits between Piccadilly and Grafton Street, a few minutes from Green Park station, with Piccadilly Circus and Bond Street walkable.

It is one intimate room of around 200 people, built around red velvet booths beneath backlit gold disc walls, with red velvet curtains, an arched doorway and low red lighting. The room fills early by design, so arrive in good time. The music is open format, hip hop, RnB and house, read to the room on the night rather than fixed to one genre.

Rumour runs a no-photography policy: no photos or video in the main room or on the dance floor, and the floor team enforce it. That is the single clearest difference from the rooms around it. The photos on this page are the venue's own.

Entry works two ways. There is a ladies' guestlist, free to £20 on the door depending on the night and how busy it is; men are not added to the guestlist. For men and mixed groups the route in is a booth, from £1,000 minimum spend, which covers entry for the whole group. Across eight people that is roughly £125 each, spent on drinks. The dress code is smart and dressed up: heels for ladies, a considered look for men, no sportswear, no fancy dress, trainers at the door's discretion. Entry is 18+ with photo ID.

Wednesday and Thursday are the more relaxed nights and the easiest for guestlist entry. Friday and Saturday fill out, so a booth is worth arranging in advance. The venue presents itself as a members' club; we book tables and guestlist for non-members, and the 200-capacity room suits private hire and corporate takeovers, with terms on request. 99 Regent Street, Tape London and Maddox are all a short walk if you want a second room.`,
    address: '1 Dover Street, Mayfair, London W1S 4LD',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['Hip-Hop', 'RnB', 'House'],
    openingNights: 'Wednesday, Thursday, Friday, Saturday',
    closingTime: '4:00am',
    dressCode: 'Smart and dressed up. Heels for ladies and a considered look for men. No sportswear, no fancy dress; trainers at the door\'s discretion. 18+ with photo ID.',
    tableMinimum: '£1,000',
    crowd: '18+ with photo ID. Ladies on the guestlist, men and mixed groups on booths, and nobody filming: no photos or video in the main room or on the dance floor.',
    bestFor: 'Groups who want a booth in an intimate Mayfair room, Wednesday to Saturday until 4am. Ladies\' groups on the guestlist, and anyone who prefers a night without cameras.',
    insiderTip: 'Phones stay in pockets on the dance floor: the floor team enforce the no-photography rule. Wednesday and Thursday are the easiest nights for the ladies\' guestlist; for a Friday or Saturday booth, book ahead because the room fills early by design.',
    whyRanked: 'One intimate Mayfair room built around booths, with a no-photography policy that sets it apart from the rooms around it, open until 4am four nights a week. Booths from £1,000 cover entry for the whole group.',
    mapUrl: 'https://maps.google.com/?q=Rumour+1+Dover+Street+Mayfair+London+W1S+4LD',
    tonightSuitability: 'Open tonight if it is Wednesday to Saturday: 11pm to 4am, 18+ with photo ID. Ladies\' guestlist on the door, booths from £1,000 for men and mixed groups. Message us for tonight.',
    guestlistRealistic: true,
    guestlistNote: 'Ladies\' guestlist only, free to £20 on the door depending on the night. Men are not added to the guestlist: men and mixed groups come in on a booth from £1,000.',
    bestForGroups: 'ladies',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Wednesday and Thursday are the more relaxed nights. Friday and Saturday fill out and are worth arranging in advance, so message us as early as you can for a same-day booth.',
    heroImage: '/gallery/images/rumour-london-arched-doorway.jpg',
    cardImage: '/gallery/images/rumour-london-room-across-bar.jpg',
    galleryImages: ['/gallery/images/rumour-london-booth-disc-wall.jpg', '/gallery/images/rumour-london-room-across-bar.jpg', '/gallery/images/rumour-london-dj-booth.jpg', '/gallery/images/rumour-london-booths-wide.jpg', '/gallery/images/rumour-london-bar.jpg', '/gallery/images/rumour-london-tables-curtains.jpg'],
    imageAlt: {
      '/gallery/images/rumour-london-arched-doorway.jpg': 'The lit arched doorway and steps between two backlit disc walls at Rumour, Mayfair',
      '/gallery/images/rumour-london-booth-disc-wall.jpg': 'A curved red velvet booth with ice buckets beneath the backlit gold disc wall at Rumour, Mayfair',
      '/gallery/images/rumour-london-room-across-bar.jpg': 'Rumour, Mayfair: the room seen across the bar to the disc walls and the arched doorway',
      '/gallery/images/rumour-london-dj-booth.jpg': 'The DJ booth with Pioneer decks in front of a disc wall at Rumour, Mayfair',
      '/gallery/images/rumour-london-booths-wide.jpg': 'A row of red velvet booths beneath the backlit disc wall at Rumour, Mayfair',
      '/gallery/images/rumour-london-bar.jpg': 'The bar and its backlit bottle display at Rumour, Mayfair',
      '/gallery/images/rumour-london-tables-curtains.jpg': 'Tables set with glassware and ice buckets in front of red velvet curtains at Rumour, Mayfair',
    },
    hours: [
      { days: ['Wednesday', 'Thursday'], opens: '23:00', closes: '04:00', note: 'The more relaxed nights, and the easiest for the ladies\' guestlist' },
      { days: ['Friday', 'Saturday'], opens: '23:00', closes: '04:00', note: 'The room fills out: arrange a booth in advance' },
    ],
    nearby: ['99-regent-street', 'tape-london', 'maddox', 'dear-darling'],
  },
  {
    slug: 'libertine',
    name: 'Libertine',
    shortName: 'Libertine',
    status: 'permanently-closed',
    closedMessage: 'Libertine has closed, and Selene now operates in its place. Libertine no longer takes table bookings or guestlist names; for a table at Selene, or at Tape London or Dear Darling nearby, message us on WhatsApp.',
    alternatives: ['selene-london', 'tape-london', 'dear-darling', 'maddox'],
    tagline: 'The futuristic club just north of Oxford Circus, now closed: Selene operates in its place',
    description: 'Libertine, on Winsley Street just north of Oxford Circus, has closed, and Selene now operates in its place. What Libertine was, and the open clubs to book instead: Selene, Tape London and Dear Darling.',
    longDescription: `Libertine has closed, and Selene now operates in its place. People still search for Libertine by name, so this page explains what it was and where to go instead.

History: when it was open, Libertine was a club on Winsley Street in Fitzrovia, just north of Oxford Circus and a short walk from Mayfair, with a futuristic look, clean lines and modern lighting, and it played hip-hop and RnB to a fashion-forward crowd. Tables started from £1,000 at the time.

For a table in the same spot today, Selene is the venue that now operates there. Tape London on Hanover Square suits the same hip-hop and RnB crowd, and Dear Darling suits groups who want cocktails before the dancing.`,
    address: '4 Winsley Street, Fitzrovia, London W1W 8HF',
    area: 'Fitzrovia',
    areas: ['Fitzrovia', 'Central London'],
    musicGenres: ['Hip-Hop', 'RnB'],
    openingNights: 'Closed',
    closingTime: 'Closed',
    dressCode: 'When it was open, Libertine asked for smart, fashion-forward outfits and turned away casual or athletic wear.',
    tableMinimum: 'Closed',
    crowd: 'When it was open: fashion-forward creatives, professionals and influencers, mostly in their mid twenties to mid thirties.',
    bestFor: 'Libertine has closed. Selene now operates in its place, and Tape London and Dear Darling suit the same crowd.',
    insiderTip: 'Libertine has closed. Selene now operates in its place.',
    whyRanked: 'Libertine has closed.',
    mapUrl: 'https://maps.google.com/?q=Libertine+London+4+Winsley+Street',
    tonightSuitability: 'Permanently closed.',
    guestlistRealistic: false,
    guestlistNote: 'Permanently closed.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Permanently closed.',
    heroImage: '/gallery/images/fe4414_8742ffee41884142b564cb9eb73dbd2e.jpg',
    cardImage: '/gallery/images/fe4414_8c53c9c02f2f4173aa840081ff97993c.jpg',
    galleryImages: ['/gallery/images/fe4414_a356370fa60d48ee9b6b3469c2b7ca3b.jpg', '/gallery/images/fe4414_9d461c43831448e09e1bdac31fb73748.jpg'],
  },
  {
    slug: 'luxx-club',
    name: 'Luxx Club London',
    shortName: 'Luxx',
    status: 'permanently-closed',
    closedMessage: 'Luxx Club London has closed. Its Berkeley Street site became Funky Buddha again and now operates as Itzel. Luxx no longer takes table bookings or guestlist names. For an open-format night with a show, try Cirque Le Soir, The London Reign or Tape London.',
    alternatives: ['cirque-le-soir', 'the-london-reign', 'tape-london', 'dear-darling'],
    tagline: 'The Mayfair light-show club, now closed: its Berkeley Street site is now Itzel',
    description: 'Luxx Club London in Mayfair has closed; its Berkeley Street site is now Itzel. What Luxx was, and the open clubs to book instead: Cirque Le Soir, The London Reign and Tape London.',
    longDescription: `Luxx Club London has closed. The Berkeley Street site was Funky Buddha, then went through several rebrands including Luxx, became Funky Buddha again, and now operates as Itzel. People still search for Luxx by name, so this page explains what it was and where to go instead.

History: when it was open, Luxx was known for its LED light shows, with walls and ceilings that changed through the night in time with the music. It played open format with a lean towards hip-hop, and it drew birthday groups, regulars and international visitors. Tables started from £1,000 at the time.

For a night where the room is part of the show today, Cirque Le Soir has performers around the tables, The London Reign pairs dinner with a cabaret and a club, and Tape London is the hip-hop choice with a harder door.`,
    address: 'Mayfair, London W1',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['Open Format', 'Hip-Hop'],
    openingNights: 'Closed',
    closingTime: 'Closed',
    dressCode: 'When it was open, Luxx followed the smart Mayfair standard: smart shoes for men and no sportswear.',
    tableMinimum: 'Closed',
    crowd: 'When it was open: locals, birthday groups and international visitors, mostly in their twenties and early thirties.',
    bestFor: 'Luxx Club London has closed; its Berkeley Street site is now Itzel. Cirque Le Soir, The London Reign and Tape London suit the same celebration crowd.',
    insiderTip: 'Luxx Club London has closed. Its Berkeley Street site now operates as Itzel.',
    whyRanked: 'Luxx Club London has closed.',
    mapUrl: 'https://maps.google.com/?q=Luxx+Club+London+Mayfair',
    tonightSuitability: 'Permanently closed.',
    guestlistRealistic: false,
    guestlistNote: 'Permanently closed.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Permanently closed.',
    heroImage: '/gallery/images/fe4414_a3ed16e550ee4a7cb8fd937b2d1cbb52.jpg',
    cardImage: '/gallery/images/fe4414_73a4e6bb3bd84387ad1f114751e321a5.jpg',
    galleryImages: ['/gallery/images/fe4414_17b5d83792d8412abf2893e2cdd81941.jpg', '/gallery/images/fe4414_4ebd9c3941ed440f997e51cb8fc2c279.jpg'],
  },
  {
    slug: 'maddox',
    name: 'Maddox',
    shortName: 'Maddox',
    status: 'open',
    tagline: 'Where Mayfair\'s finest Italian dining transitions seamlessly into house music until late',
    description: 'Restaurant and nightclub hybrid in Mayfair. Italian cuisine followed by house music clubbing. Tables from £1,000.',
    longDescription: `Maddox is one of those Mayfair venues that genuinely does two things well, and that's rare. By early evening, it's a refined Italian restaurant serving dishes that would stand up in any serious dining review. By midnight, it's a house music club with one of the best sound systems in W1. The transition between the two happens seamlessly, and it's this dual identity that makes Maddox special.

The restaurant side is no afterthought. The Italian menu is authentically prepared, the wine list is carefully curated, and the dining room has the kind of warm, sophisticated atmosphere that makes you want to stay longer than you planned. Many guests arrive for dinner with no intention of staying for the club, and end up staying until close.

When the music takes over, Maddox becomes a house music destination. This is notable because most Mayfair clubs lean heavily into hip-hop: Maddox's house music policy gives it a distinct sonic identity. The DJs are quality, the system is tuned for the genre, and the crowd that stays for the music genuinely appreciates it.

The dual format means the crowd is interesting. Early evening brings food enthusiasts and couples. Late night brings house music devotees and club regulars. The crossover period, when diners decide to stay, creates a unique energy that pure nightclubs can't replicate.

Tables start from £1,000 for the club portion of the evening. Dinner reservations are separate and more accessible. The smartest move is booking dinner and letting the evening evolve naturally into the club.`,
    address: 'Mayfair, London W1',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['House'],
    openingNights: 'Thursday, Friday, Saturday',
    closingTime: '6:00am',
    dressCode: 'Smart elegant. The dining room sets the standard. This is a venue where people dress well for dinner and maintain that standard into the evening.',
    tableMinimum: '£1,000',
    crowd: 'Foodies, house music enthusiasts, professionals. Average age 27 to 40.',
    bestFor: 'Couples and groups who want dinner and clubbing in one venue without compromising on either. House music lovers in Mayfair.',
    insiderTip: 'Book dinner for 9pm: you\'ll have a relaxed meal and be perfectly positioned as the music transitions. The house music programming on Fridays is particularly strong.',
    whyRanked: 'The restaurant-to-club transition is the smoothest in London, and the house music policy gives Maddox a unique position in a hip-hop dominated market.',
    mapUrl: 'https://maps.google.com/?q=Maddox+Club+London+Mayfair',
    tonightSuitability: 'Sophisticated dinner-to-club transition. House music, cocktails, and a grown-up crowd. Great for date nights.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist available and realistic for most groups. Couples especially welcome.',
    bestForGroups: 'mixed',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'Dinner reservations and club tables often available same-day, especially midweek.',
    heroImage: '/gallery/images/fe4414_8b5a36eadc454e18b89e9d4093858634.jpg',
    cardImage: '/gallery/images/fe4414_4f8ffd1c85424160acecfb2179b112e5.jpg',
    galleryImages: ['/gallery/images/fe4414_abbed8cf1a734478b4e50ac19c0815cb.jpg', '/gallery/images/fe4414_b8610046edd041589056cde77a7c0816.jpg', '/gallery/images/fe4414_ded9cc7fa1384e0dbcea15e23b3c711a.jpg', '/gallery/images/fe4414_b73c59d02559433baf6bdaff91a1bff3.jpg', '/gallery/images/fe4414_ab79d0b759bf40809b9f375b219a4b87.jpg', '/gallery/images/fe4414_281a5650e67a47fca8d2610ee3b66d1e.jpg'],
  },
  {
    slug: 'scotch-of-st-james',
    name: 'Scotch of St James',
    shortName: 'Scotch',
    status: 'open',
    tagline: 'The historic St James\'s club where Jimi Hendrix played and London\'s elite still parties',
    description: 'Exclusive historic club in St James\'s with a legendary past dating back to the 1960s. Elegant parties in an intimate setting. Tables from £1,000.',
    longDescription: `Scotch of St James carries more history than any other nightclub in London. This is the venue where Jimi Hendrix played impromptu sets in the 1960s, where The Beatles hung out, and where London's cultural elite have gathered for over half a century. That history isn't just a marketing angle. You feel it the moment you walk through the door.

The venue has been updated over the decades but retains an atmosphere that connects to its heritage. It's intimate, darkly elegant, and has the kind of character that modern clubs struggle to manufacture. The interiors blend the venue's historic bones with contemporary luxury: leather booths, warm lighting, and a layout that creates distinct areas within a compact space.

The music varies by night but the overall programming leans towards curated, elegant party sets. This isn't a venue where the DJ plays the latest chart hits on repeat: the musical selection has more depth and variety, reflecting the venue's roots in music culture. Expect everything from classic soul and funk to contemporary hip-hop, handled with taste.

The crowd at Scotch tends to be slightly older and more discerning than at some of the flashier Mayfair clubs. These are people who appreciate history and atmosphere over spectacle and Instagram moments. The regulars are loyal and the venue benefits from a genuine community feel.

Tables start from £1,000 and the intimate scale means every table feels premium. Entry is walk-in at the door; there is no guestlist. Tables can be booked, and the space fills quickly. The door policy is selective: presentation matters.`,
    address: 'Mason\'s Yard, London SW1Y 6BU',
    area: 'St James\'s',
    areas: ['St James\'s', 'Central London'],
    musicGenres: ['Mixed', 'Soul', 'Funk', 'Hip-Hop'],
    openingNights: 'Thursday, Friday, Saturday',
    closingTime: '5:00am',
    dressCode: 'Smart and refined. Think classic rather than trendy. Well-dressed without trying too hard: the Scotch crowd values understated style.',
    tableMinimum: '£1,000',
    crowd: 'Music lovers, creative professionals, older clientele who appreciate heritage. Average age 28 to 45.',
    bestFor: 'Anyone who appreciates history and atmosphere. Music lovers who want more curated programming. Couples looking for intimate, sophisticated nightlife.',
    insiderTip: 'Ask about the venue\'s history when you visit: the staff know the stories and the Hendrix connection is genuine. Thursday nights tend to be more intimate and musically eclectic.',
    whyRanked: 'No other club in London has this combination of genuine history, intimate atmosphere, and musical credibility. It\'s a living piece of London\'s cultural heritage.',
    mapUrl: 'https://maps.google.com/?q=Scotch+of+St+James+London',
    tonightSuitability: 'Historic St James\'s atmosphere with an eclectic crowd. More relaxed than the big-name venues, genuine character.',
    guestlistRealistic: false,
    noGuestlist: true,
    guestlistNote: 'Entry is walk-in at the door; there is no guestlist. Tables can be booked.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'One of the easier West End venues for same-day table bookings. Good availability most nights.',
    heroImage: '/gallery/images/fe4414_58f05bf5164c42dc994932151da108be.jpg',
    cardImage: '/gallery/images/fe4414_c5d71df402634f1bb95e48817e645371.jpg',
    galleryImages: ['/gallery/images/fe4414_de7fc0b8b7b04a1e956a7161623452b6.jpg', '/gallery/images/fe4414_5a886c260d914f009b5e498b98c5dfe4.jpg', '/gallery/images/fe4414_6f2589c074724205998ccd4113a4a94b.jpg', '/gallery/images/fe4414_4a9e8d6a5af24e05a5817d8d20c43909.jpg', '/gallery/images/fe4414_d9c7d11ba4494929b40a6173e605018a.jpg', '/gallery/images/fe4414_c1cdde8590474c1fa5509122636f79d1.jpg'],
  },
  {
    slug: '99-regent-street',
    name: '99 Regent Street',
    shortName: '99 Regent Street',
    status: 'open',
    previousName: 'Cuckoo Club',
    metaTitle: '99 Regent Street (formerly Cuckoo Club): Opening Hours',
    metaDescription: '99 Regent Street (formerly Cuckoo Club) opens Wednesday to Saturday, 11pm to 4am, over 19s only. Two floors by Piccadilly Circus and tables from £600.',
    tagline: 'Two floors behind the Swallow Street door by Piccadilly Circus: hip hop and RnB upstairs, house downstairs, Wednesday to Saturday until 4am',
    description: '99 Regent Street (formerly Cuckoo Club) is a two-floor club by Piccadilly Circus, open Wednesday to Saturday from 11pm to 4am for over 19s. Hip hop and RnB upstairs, house downstairs, tables from £600. Book on WhatsApp.',
    longDescription: `99 Regent Street (formerly Cuckoo Club) is the two-floor club behind the Swallow Street entrance at the Piccadilly Circus end of Regent Street, open Wednesday, Thursday, Friday and Saturday from 11pm to 4am. The Cuckoo Club name is no longer used: 99, also styled NinetyNine, is the Cuckoo founders reunited on the same floor with a new concept, opened in October 2026. Entry is for over 19s with physical photo ID.

Upstairs is the main room, where most of the tables sit, playing open-format hip hop and RnB. A staircase leads down to the second floor, which runs house and is darker and more dance-focused. Each floor holds around 200 people, and the club is finished in dark panelling, warm low lighting and banquette seating, with a long bar. Both floors run on Friday and Saturday; on Wednesday and Thursday one floor opens.

Tables start from £600 minimum spend, spent on drinks rather than charged as a fee on top, and a table covers entry for the whole group. The minimum rises with the night, the group size and the position in the room, and VIP and larger tables are arranged on request. Guestlist is by request and mixed groups are welcome: it is not a ladies-only list. Entry on the guestlist runs from free to about £50 depending on the night and arrival time, and we confirm names and the night's terms before you go.

The dress code is elegant and strictly checked. No sportswear, running trainers, shorts, caps or fancy dress; clean minimal trainers are at the door's discretion, and black is the safe choice. Membership exists at the venue, but the details are not published, and we book tables and guestlist for non-members. Private events and corporate hire are arranged through us, with capacities, minimums and terms on request.

The address has been a nightlife name since 1954, when Al Burnett's Stork Club drew guests from Harold Macmillan to Frank Sinatra and Elizabeth Taylor, and then the Cuckoo Club held the floor for the best part of two decades. Piccadilly Circus station is two minutes away; Oxford Circus and Green Park are walkable. Rumour on Dover Street, Tape London, Maddox and Dear Darling are all a short walk if you want a second room later in the night.`,
    address: '99 Regent Street, London W1B 4EZ',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['Hip-Hop', 'RnB', 'House'],
    openingNights: 'Wednesday, Thursday, Friday, Saturday',
    closingTime: '4:00am',
    dressCode: 'Elegant and strictly checked. No sportswear, running trainers, shorts, caps or fancy dress. Clean minimal trainers at the door\'s discretion; black is the safe choice. Over 19s only, with physical photo ID.',
    tableMinimum: '£600',
    crowd: 'Over 19s with photo ID, a year older than most London doors, and mixed groups welcome on the guestlist. Hip hop and RnB in the main room upstairs, a house crowd downstairs.',
    bestFor: 'Groups who want a table by Piccadilly Circus from £600, Wednesday to Saturday until 4am. Mixed groups on the guestlist, and anyone who wants hip hop and house under one roof.',
    insiderTip: 'Bring physical photo ID: the door is 19+. Both floors run on Friday and Saturday; on Wednesday and Thursday one floor opens, so ask us which room is running before you arrive.',
    whyRanked: 'Two rooms, two sounds and a 4am close by Piccadilly Circus, with tables from £600 that cover entry for the group. The founders of the Cuckoo Club back on the same floor with a new concept.',
    mapUrl: 'https://maps.google.com/?q=99+Regent+Street+London+W1B+4EZ',
    tonightSuitability: 'Open tonight if it is Wednesday to Saturday: doors at 11pm, close at 4am, over 19s with photo ID. Tables from £600 and a mixed-group guestlist. Message us for tonight.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist is by request and mixed groups are welcome. Entry runs from free to about £50 depending on the night and arrival time; we confirm names and the night\'s terms before you go.',
    bestForGroups: 'mixed',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Same-day tables are checked on WhatsApp: send your group size and arrival time and we confirm what is available that night. The earlier in the day you message, the more choice of table.',
    heroImage: '/gallery/images/99-regent-street-main-room.jpg',
    cardImage: '/gallery/images/99-regent-street-bar.jpg',
    galleryImages: ['/gallery/images/99-regent-street-main-room.jpg', '/gallery/images/99-regent-street-staircase.jpg', '/gallery/images/99-regent-street-bar.jpg', '/gallery/images/99-regent-street-downstairs.jpg', '/gallery/images/99-regent-street-entrance.jpg'],
    imageAlt: {
      '/gallery/images/99-regent-street-main-room.jpg': '99 Regent Street, the main room upstairs',
      '/gallery/images/99-regent-street-staircase.jpg': '99 Regent Street, the staircase between the two floors',
      '/gallery/images/99-regent-street-bar.jpg': '99 Regent Street, the bar',
      '/gallery/images/99-regent-street-downstairs.jpg': '99 Regent Street, the downstairs house room',
      '/gallery/images/99-regent-street-entrance.jpg': '99 Regent Street, the entrance',
    },
    hours: [
      { days: ['Wednesday', 'Thursday'], opens: '23:00', closes: '04:00', note: 'One floor open' },
      { days: ['Friday', 'Saturday'], opens: '23:00', closes: '04:00', note: 'Both floors open: hip hop and RnB upstairs, house downstairs' },
    ],
    nearby: ['rumour-london', 'tape-london', 'maddox', 'dear-darling'],
    sameStreet: ['bisou-mayfair'],
  },
  {
    slug: 'dear-darling',
    name: 'Dear Darling Mayfair',
    shortName: 'Dear Darling',
    status: 'open',
    metaTitle: 'Dear Darling Mayfair: Tables from £800 and Guestlist',
    tagline: 'St James\'s most opulent cocktail bar with a late-night secret',
    description: 'Opulent St James\'s cocktail bar with chandeliers and velvet booths. Premium cocktails with late-night clubbing. Tables from £800.',
    longDescription: `Dear Darling is St James's at its most decadent. Walking in feels like stepping into a gilded private salon: chandeliers hang from ornate ceilings, velvet booths line the walls, and every surface seems designed to catch the warm, amber lighting. It's unapologetically opulent, and it works.

This venue starts the evening as a premium cocktail bar. The drinks list is extensive and genuinely excellent: the bartenders are skilled, the ingredients are top-tier, and the presentation matches the surroundings. This isn't a bar that serves cocktails as an afterthought to the clubbing: the cocktail experience is a genuine draw in itself.

As the night progresses, Dear Darling transitions into a late-night venue with DJs and dancing. The transition is gentler than at pure nightclubs: the music builds gradually, the lighting shifts, and the cocktail bar atmosphere evolves into something more energetic without losing its elegance. It's an approach that suits people who want a stylish evening that becomes a night out organically.

The crowd is well-dressed and appreciative of the venue's aesthetic. This is a place where people come to feel glamorous, and the surroundings deliver on that promise. Couples, small groups, and pre-club gatherings are common, though many guests who arrive for "just a drink" end up staying until close.

Tables start from £800 minimum spend for the late-night experience. Earlier evening bookings for cocktails are more flexible. The door policy is smart but welcoming: this venue wants you to enjoy yourself, not intimidate you.`,
    address: '91 Jermyn Street, St James\'s, London',
    area: 'St James\'s',
    areas: ['St James\'s', 'Central London'],
    musicGenres: ['Mixed', 'Deep House', 'RnB'],
    openingNights: 'Thursday, Friday, Saturday, Sunday',
    closingTime: '6:00am',
    dressCode: 'Smart glamorous. The venue\'s opulence sets the standard. Dress to match your surroundings.',
    tableMinimum: '£800',
    crowd: 'Glamour-conscious, cocktail enthusiasts, couples, pre-club groups. Average age 26 to 38.',
    bestFor: 'Couples looking for a glamorous date night. Groups who want cocktails first and dancing later. Anyone who appreciates opulent interiors.',
    insiderTip: 'Arrive at 9pm for cocktails when the venue is at its most atmospheric. The transition to late-night happens gradually. Enjoy the evolution rather than arriving at midnight.',
    whyRanked: 'The cocktail-to-club transition in these surroundings is unmatched. It\'s the most beautiful room in St James\'s nightlife.',
    mapUrl: 'https://maps.google.com/?q=Dear+Darling+91+Jermyn+Street+London',
    tonightSuitability: 'Glamorous cocktail bar that becomes a late-night venue. Best for an elegant, low-key start to the evening.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist available. The cocktail bar format means entry is generally straightforward.',
    bestForGroups: 'ladies',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'Very flexible for same-day bookings. The cocktail-focused format means less pressure on table minimums.',
    heroImage: '/gallery/images/fe4414_b3ddf2c48c9d49dfbd53bd0710bcf757.jpg',
    cardImage: '/gallery/images/fe4414_9584be9cd3af42b28799afa2a52a64ec.jpg',
    galleryImages: ['/gallery/images/fe4414_e139c9c3f58a470ba008a1ac6ddbd730.jpg', '/gallery/images/fe4414_d06e7bf2872e4c60853096d8aa8afe24.jpg', '/gallery/images/fe4414_af41f902101148d3866c12c28816d0d0.jpg', '/gallery/images/fe4414_49fe694c3d33461193c27d16f731a5df.jpg', '/gallery/images/fe4414_6e2adddf70f24f388d49faeba85db960.jpg', '/gallery/images/fe4414_491c64bede334c11aad784d7517742a7.jpg'],
  },
  {
    slug: 'beat-london',
    name: 'BEAT London',
    shortName: 'BEAT',
    status: 'open',
    metaTitle: 'How to Get Into BEAT London: Tables, Not Tickets',
    metaDescription: 'How to get into BEAT London: entry is by table booking from £1,000. No tickets, no guestlist. Non-members can book a table, and doors are at 1am.',
    hours: [
      { days: ['Thursday'], opens: '01:00', closes: '06:00', note: 'Select Thursdays only, so check with us first', select: true },
      { days: ['Friday', 'Saturday'], opens: '01:00', closes: '06:00' },
    ],
    schemaHours: [{ days: ['Saturday', 'Sunday'], opens: '01:00', closes: '06:00' }],
    hoursNote: 'Nights run into the next morning, so a Friday night at BEAT means doors at 1am on Saturday morning.',
    entryGuide: {
      heading: 'How to Get Into BEAT London',
      lead: 'Entry to BEAT London is by table booking, with tables from £1,000 minimum spend. There is no guestlist and there are no tickets, non-members can book a table, and the doors are at 1am. Message us on WhatsApp with your night and group size and we will book it for you.',
      sections: [
        {
          heading: 'Are There Tickets for BEAT London?',
          paragraphs: [
            'No. There are no tickets for BEAT London, so there is nothing to buy in advance and no ticket that will get you through the door. Entry is by table booking. If you have seen a ticket offered for BEAT, message us before you pay for anything.',
          ],
        },
        {
          heading: 'Do You Need to Be a Member?',
          paragraphs: [
            'No. BEAT has members, and non-members can book a table.',
          ],
        },
        {
          heading: 'How to Book a Table',
          paragraphs: [
            'Tell us the night and the size of your group on WhatsApp, and we will come back with what is available. Last-minute tables are often possible, subject to availability. BEAT opens on Friday, Saturday and select Thursdays, so check with us before you plan around a Thursday.',
            'As of November 2026, tables start from £1,000 minimum spend, spent on drinks, and VIP tables start from £2,000. Bottles start from £750, in line with other clubs.',
          ],
        },
        {
          heading: 'What to Bring',
          paragraphs: [
            'Bring photo ID, as BEAT is 18+. Dress smart casual with no sportswear: trainers only work if they are clean and smart, and that is at the door\'s discretion. The doors are at 1am, so plan dinner or a bar first rather than arriving early.',
          ],
        },
      ],
      faqs: [
        { question: 'How do you get into BEAT London?', answer: 'By booking a table. Tables start from £1,000 minimum spend, spent on drinks, and we can book one for you on WhatsApp.' },
        { question: 'Are there tickets for BEAT London?', answer: 'No. There are no tickets for BEAT London. Entry is by table booking.' },
        { question: 'Is there a guestlist at BEAT London?', answer: 'No. BEAT does not run a guestlist. Entry is by table booking.' },
        { question: 'Can non-members get into BEAT London?', answer: 'Yes. BEAT has members, and non-members can book a table.' },
        { question: 'What time do the doors open at BEAT London?', answer: 'The doors are at 1am and the club closes at 6am, on Friday, Saturday and select Thursdays. Nights run into the next morning, so a Friday night means doors at 1am on Saturday morning.' },
        { question: 'Can I get a last-minute table at BEAT London?', answer: 'Often, yes, subject to availability. Message us on WhatsApp on the day and we will tell you what is available.' },
        { question: 'What do I need to bring to BEAT London?', answer: 'Photo ID, as BEAT is 18+. The dress code is smart casual with no sportswear, and trainers only if clean and smart, at the door\'s discretion.' },
      ],
    },
    tagline: 'Entry by table booking from £1,000. No tickets, no guestlist.',
    description: 'After-hours house music club at 48 Margaret Street, open 1am to 6am. Entry by table booking from £1,000: no guestlist, no tickets.',
    longDescription: `BEAT London, also known as BEAT Club, is an after-hours house music club at 48 Margaret Street in Fitzrovia, with Oxford Circus the nearest tube and Mayfair a short walk away. It opens at 1am and closes at 6am on Friday, Saturday and select Thursdays, so people plan dinner or a bar first.

The capacity is about 250, and the venue's own account is that it has one of London's finest sound systems. It also says that it opened in 1966 as The Speakeasy Club, known as The Speak, which hosted Jimi Hendrix, The Beatles, Bob Marley and David Bowie, as well as King Crimson's debut, and that it has since been extensively renovated.`,
    address: '48 Margaret Street, Fitzrovia, London W1W 8SE',
    area: 'Fitzrovia',
    areas: ['Central London'],
    musicGenres: ['House'],
    openingNights: 'Friday, Saturday and select Thursdays',
    closingTime: '6:00am',
    dressCode: 'Smart casual, no sportswear. Trainers only if clean and smart, at the door\'s discretion.',
    tableMinimum: '£1,000',
    crowd: 'People who want house music late and have planned their night around a 1am start. BEAT is 18+ with photo ID.',
    bestFor: 'Groups who want a table, house music and a 6am finish.',
    insiderTip: 'The doors are at 1am, so there is no reason to arrive early. Book the table first, plan dinner or a bar, and keep your photo ID with you.',
    whyRanked: 'Its 1am to 6am hours set it apart from the clubs around it, and the venue\'s own account is that it has one of London\'s finest sound systems.',
    mapUrl: 'https://maps.google.com/?q=BEAT+London+Margaret+Street',
    tonightSuitability: 'Open Friday, Saturday and select Thursdays, with doors at 1am and a 6am close. House music, entry by table booking from £1,000. No guestlist, no tickets.',
    guestlistRealistic: false,
    noGuestlist: true,
    guestlistNote: 'BEAT doesn\'t run a guestlist. Entry is by table booking.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'Last-minute tables are often possible, subject to availability. Message us on the day and we will tell you what is available. Doors are at 1am.',
    heroImage: '/gallery/images/fe4414_c0f53cc6cfe84299987ece034fa64e25.jpg',
    cardImage: '/gallery/images/fe4414_d98580822591406082db347183f9192a.jpg',
    galleryImages: ['/gallery/images/fe4414_2b0b9405f5084a1bb087854db63c68ab.jpg', '/gallery/images/fe4414_9bca79c7758d42a48f33bfe38f57e6d0.jpg', '/gallery/images/fe4414_8d1b76fde5204b9d845400d8d6d40739.jpg', '/gallery/images/fe4414_f00637f3a2a740078b492ed93e5ec5e5.jpg', '/gallery/images/fe4414_938458d67f614f5cb736ac0e2e4fe1f9.jpg', '/gallery/images/fe4414_f06a962e34d74d8d88f62e3607c5dab0.jpg'],
  },
  {
    slug: 'ministry-of-sound',
    name: 'Ministry of Sound',
    shortName: 'Ministry',
    status: 'open',
    metaTitle: 'Ministry of Sound London: Closing Time, Dress Code, Tables',
    tagline: 'London\'s legendary superclub: the cathedral of electronic music since 1991',
    description: 'Iconic South London superclub in Elephant & Castle. Multiple rooms, world-class sound, house and techno. Tables from £1,000.',
    longDescription: `Ministry of Sound needs no introduction, but it deserves one anyway. Since 1991, this Elephant & Castle institution has been the benchmark against which every other dance music venue in London is measured. The building might not look like much from the outside, but step through the doors and you're entering hallowed ground for anyone who cares about electronic music.

The main room, The Box, is legendary. The custom-built sound system is one of the finest in the world, and the room has been acoustically engineered to deliver sound that you feel in your chest. The bass is precise rather than overwhelming, and the clarity at every frequency is remarkable. DJs regularly cite Ministry's system as the best they've played on.

Multiple rooms offer different sonic experiences throughout the night. The main room handles the headline acts and biggest energy, while the secondary rooms explore different genres and tempos. This multi-room format means the venue caters to diverse tastes within a single visit. You might hear techno in one room, house in another, and something completely unexpected in a third.

The crowd is genuinely diverse: in age, background, and music taste. Ministry attracts everyone from seasoned ravers who've been coming since the 90s to new converts experiencing their first proper sound system. The common thread is respect for the music and the venue's legacy.

Unlike the Mayfair clubs, Ministry operates on a larger scale. Capacity runs into the thousands, queues can be significant, and the atmosphere is different: more egalitarian, more music-focused, less concerned with VIP status. Ministry of Sound doesn't run a guestlist. Entry is by table booking, from £1,000, and tickets are sold for its events. Ministry is fundamentally about the dancefloor experience.`,
    address: '103 Gaunt Street, London SE1 6DP',
    area: 'Elephant & Castle',
    areas: ['South London'],
    musicGenres: ['House', 'Techno', 'Electronic'],
    openingNights: 'Friday, Saturday (and select special events)',
    closingTime: '6:00am (sometimes later for special events)',
    dressCode: 'Relaxed but no effort at all will be noticed. Comfortable clubbing wear is fine: trainers are acceptable. No football shirts or overly casual sportswear.',
    tableMinimum: '£1,000',
    crowd: 'Electronic music enthusiasts of all ages and backgrounds. Average age 22 to 45.',
    bestFor: 'Electronic music purists. Anyone who wants to experience a world-class sound system. Groups who want to dance until 6am. People who prefer music-first venues over VIP-focused clubs.',
    insiderTip: 'Buy tickets in advance for headline events. They sell out. Arrive by midnight to avoid the longest queues. Spend time in the smaller rooms too: some of the best sets happen away from the main stage.',
    whyRanked: 'Ministry of Sound is a London institution and one of the most important nightclubs in the world. The sound system, the history, and the commitment to electronic music make it irreplaceable.',
    mapUrl: 'https://maps.google.com/?q=Ministry+of+Sound+London',
    tonightSuitability: 'The legendary club with the best sound system in London. Ticket-based entry: no guestlist politics, just music.',
    guestlistRealistic: false,
    noGuestlist: true,
    guestlistNote: 'Ministry of Sound doesn\'t run a guestlist. Entry is by table booking, and tickets are sold for its events.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'Tables available but Ministry is primarily a ticket venue. Check the lineup and buy tickets online.',
    heroImage: '/gallery/images/fe4414_689a9421d94a4eea995ef11e2cacc696.jpg',
    cardImage: '/gallery/images/fe4414_a674720f37584280b76863c91b91ae54.jpg',
    galleryImages: ['/gallery/images/fe4414_16a4f9f6906b41aa8f20b18ac3899475.jpg', '/gallery/images/fe4414_a96c1c8ad3b04bc38b80332d307f8724.jpg', '/gallery/images/fe4414_4d46bfda41374b7b9f1779d9757bc871.jpg', '/gallery/images/fe4414_d0f23381f8094125a6bf2ee0f93def16.jpg', '/gallery/images/fe4414_872ac846290a4666b58be8ddf31d25bf.jpg', '/gallery/images/fe4414_2927b7810b9c4b14a8358df996c0408e.jpg'],
  },
  {
    slug: 'lio-london',
    name: 'Lio Club London',
    shortName: 'Lio',
    status: 'permanently-closed',
    closedMessage: 'Lio Club London has closed. The Mayfair dinner, show and club venue no longer takes table bookings or guestlist names. For dinner, a show and a club in one night, try The London Reign, Cirque Le Soir or Maddox.',
    alternatives: ['the-london-reign', 'cirque-le-soir', 'maddox', 'the-box-london'],
    tagline: 'The Ibiza dinner-club concept in Mayfair, now closed',
    description: 'Lio Club London in Mayfair has closed. What it was, and the open clubs to book instead for dinner, a show and a club: The London Reign, Cirque Le Soir and Maddox.',
    longDescription: `Lio Club London has closed. People still search for Lio by name, so this page explains what it was and where to go instead.

History: when it was open, Lio brought the dinner, show and club format of its Ibiza original to Mayfair. Mediterranean dining led into live performers and dancers, and the night ended as a club with upbeat open-format music and an international crowd. Tables started from £1,000 for the club part of the night at the time.

For the same dinner-show-club night today, The London Reign on Piccadilly is the closest match, Cirque Le Soir adds performers around the tables, and Maddox moves from an Italian dinner into a house music club.`,
    address: 'Mayfair, London W1',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['Open Format', 'House', 'Pop'],
    openingNights: 'Closed',
    closingTime: 'Closed',
    dressCode: 'When it was open, Lio asked for a glamorous, Ibiza-meets-Mayfair look and enforced its dress code.',
    tableMinimum: 'Closed',
    crowd: 'When it was open: an international, well-travelled crowd, mostly in their late twenties to early forties.',
    bestFor: 'Lio Club London has closed. The London Reign, Cirque Le Soir and Maddox suit the same dinner-and-show crowd.',
    insiderTip: 'Lio Club London has closed.',
    whyRanked: 'Lio Club London has closed.',
    mapUrl: 'https://maps.google.com/?q=Lio+Club+London+Mayfair',
    tonightSuitability: 'Permanently closed.',
    guestlistRealistic: false,
    guestlistNote: 'Permanently closed.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Permanently closed.',
    heroImage: '/gallery/images/fe4414_0023ee263fca4fe9806bc09d74113eaa.jpg',
    cardImage: '/gallery/images/fe4414_002538ddacfe4ce1a4fe89fa0e8305ae.jpg',
    galleryImages: ['/gallery/images/fe4414_00edcb5adc4c4c4cb5dd97d80ea2f4c4.jpg'],
  },
  {
    slug: 'funky-buddha',
    name: 'Funky Buddha London',
    shortName: 'Funky Buddha',
    status: 'permanently-closed',
    closedMessage: 'Funky Buddha has closed, and Itzel now operates at its Berkeley Street address. Funky Buddha no longer takes table bookings or guestlist names. For the same RnB and hip-hop with a celebration crowd, try Tape London, The London Reign or Dear Darling.',
    alternatives: ['tape-london', 'the-london-reign', 'dear-darling', 'scotch-of-st-james'],
    tagline: 'The long-running Mayfair club on Berkeley Street, now closed',
    description: 'Funky Buddha London on Berkeley Street, Mayfair, has closed; Itzel now operates at its Berkeley Street address. Open alternatives for a similar RnB and hip-hop night: Tape London, The London Reign and Dear Darling.',
    longDescription: `Funky Buddha London has closed, and Itzel now operates at its Berkeley Street address. Funky Buddha was one of the longest-running clubs in Mayfair, and people still search for it by name, so this page explains what it was and where to go instead.

When it was open, Funky Buddha on Berkeley Street played RnB, hip-hop and funky house to a crowd of loyal regulars, birthday groups and the occasional famous face, and it was known as one of the friendlier doors in Mayfair.

For the same sound and crowd today, Tape London on Hanover Square is the closest match on music, with a much harder door. The London Reign suits birthday groups who want a show, Dear Darling suits groups who want cocktails before the dancing, and Scotch of St James is the heritage choice.`,
    address: 'Berkeley Street, London W1J 8DY',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['RnB', 'Hip-Hop', 'Funky House'],
    openingNights: 'Closed',
    closingTime: 'Closed',
    dressCode: 'When it was open, Funky Buddha followed the smart Mayfair standard: smart shoes and no sportswear.',
    tableMinimum: 'Closed',
    crowd: 'When it was open: loyal regulars, birthday groups and professionals, mostly in their mid twenties to forties.',
    bestFor: 'Funky Buddha has closed. Tape London, The London Reign and Dear Darling suit the same crowd.',
    insiderTip: 'Funky Buddha London has closed. Itzel now operates at its Berkeley Street address.',
    whyRanked: 'Funky Buddha London has closed.',
    mapUrl: 'https://maps.google.com/?q=Funky+Buddha+London+Berkeley+Street',
    tonightSuitability: 'Permanently closed.',
    guestlistRealistic: false,
    guestlistNote: 'Permanently closed.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Permanently closed.',
    heroImage: '/gallery/images/fe4414_0152b4f29a9540be8eef055230e66221.jpg',
    cardImage: '/gallery/images/fe4414_016460dc35074665a9f15d051da0d9de.jpg',
    galleryImages: ['/gallery/images/fe4414_0165fb3b91da4e7993307b522fb58de4.jpg', '/gallery/images/fe4414_01702fa34a044f768289fe742cd80053.jpg', '/gallery/images/fe4414_03d0d58e1fb54eb885d6b4ae0986f483.jpg', '/gallery/images/fe4414_03db13b7a1d845d2887fe95e547b1369.jpg', '/gallery/images/fe4414_03e57f432c7d4f689fa9a2d9906ef9d0.jpg', '/gallery/images/fe4414_0528f444f562494791e99146e727f269.jpg'],
  },
  {
    slug: 'the-box-london',
    name: 'The Box London',
    shortName: 'The Box',
    status: 'open',
    tagline: 'London\'s most provocative theatrical nightclub: not for the faint-hearted',
    description: 'Theatrical nightclub in Soho known for boundary-pushing performances and an anything-goes atmosphere. Tables from £1,000.',
    longDescription: `The Box is London's most deliberately provocative nightclub. Originally a New York concept, the London venue on Walker's Court in Soho has built a reputation for performances that push boundaries further than anywhere else in the city. If Cirque Le Soir is circus entertainment, The Box is the uncensored, adults-only version that nobody warns you about.

The venue is designed like a theatre: tiered seating surrounds a central stage, and the performances are the undeniable centrepiece of the experience. The acts range from burlesque to acrobatics to shows that defy easy categorisation. Nothing is accidental: every performance is choreographed, rehearsed, and designed to provoke a reaction. Some guests love it. Some are shocked. Nobody is bored.

Beyond the performances, The Box functions as a genuinely good nightclub. The music shifts between hip-hop, RnB, and house depending on the night, and the DJs maintain energy between shows. The intimate theatre layout means every seat feels close to the action, and the VIP tables bordering the stage offer an experience you genuinely cannot get anywhere else.

The door policy is one of London's most selective. The Box curates its crowd deliberately: the team are looking for people who will contribute to the energy rather than just observe. Attitude matters as much as appearance. The Box doesn't run a guestlist: entry is by table booking, from £1,000, and the competition for tables on weekends is fierce.

This is not a club for everyone, and it doesn't pretend to be. The content can be explicit, the atmosphere is intentionally intense, and the whole experience demands an open mind. But for those who embrace it, The Box delivers nights that no other venue in London can match.`,
    address: 'Walker\'s Court, London W1F 0BZ',
    area: 'Soho',
    areas: ['Soho', 'Central London'],
    musicGenres: ['Hip-Hop', 'RnB', 'House'],
    openingNights: 'Wednesday, Thursday, Friday, Saturday',
    closingTime: '4:00am',
    dressCode: 'Creative and stylish. The Box rewards individuality: dress to express rather than to conform. Smart is expected but personality is valued above formality.',
    tableMinimum: '£1,000',
    crowd: 'Creative industry, performers, fashion-forward, open-minded. Average age 25 to 40.',
    bestFor: 'Anyone who wants a genuinely unique and provocative night out. Creative types who appreciate theatrical performance. Groups looking for an experience they can\'t get anywhere else.',
    insiderTip: 'Book a table bordering the stage for the full experience: the proximity to the performances makes all the difference. Wednesday and Thursday nights are slightly easier to get into and often have the most experimental shows.',
    whyRanked: 'Nothing else in London comes close to this level of theatrical provocation combined with genuine nightclub energy. It\'s divisive by design, but those who love it are obsessed.',
    mapUrl: 'https://maps.google.com/?q=The+Box+Soho+London',
    tonightSuitability: 'Provocative cabaret meets nightclub. Boundary-pushing performances in an exclusive Soho setting.',
    guestlistRealistic: false,
    noGuestlist: true,
    guestlistNote: 'The Box doesn\'t run a guestlist. Entry is by table booking, from £1,000.',
    bestForGroups: 'high-spenders',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Same-day tables are rare. The Box requires advance planning for the best experience.',
    heroImage: '/gallery/images/fe4414_059f2162e2de4e39a12f8c67843cc717.jpg',
    cardImage: '/gallery/images/fe4414_0628cad52eb04160b0e05f31c8ab7adf.jpg',
    galleryImages: ['/gallery/images/fe4414_0671e2a8f6974449a73307a48ce1b12e.jpg', '/gallery/images/fe4414_0676bc05b33b43d1b091746138a35a8a.jpg', '/gallery/images/fe4414_06c4956241eb411b8774897492ccdb20.jpg', '/gallery/images/fe4414_072d223d158244a6815f1ed7b01e900b.jpg', '/gallery/images/fe4414_079171b00717438b8594796362b0247d.jpg', '/gallery/images/fe4414_07bc468fe5a042e0a11c182c21dc63ad.jpg'],
  },
  {
    slug: 'luna-club-london',
    name: 'Maya (formerly Luna)',
    shortName: 'Maya',
    status: 'open',
    formerName: 'Luna Club London',
    metaTitle: 'Luna Club London Is Now Maya: Tables and Guestlist',
    metaDescription: 'Luna Club London is now Maya, the luxury lounge club beneath Inca on Argyll Street, Soho. Open Friday and Saturday, 11pm to 3am. Book tables and guestlist.',
    closedMessage: 'Luna Club London, also known as Luna London, Luna by INCA or Luna Mayfair, now trades as Maya. It is the same club beneath Inca London at 8-9 Argyll Street, open Friday and Saturday from 11pm to 3am, and we book Maya tables and guestlist.',
    tagline: 'The luxury lounge club beneath Inca London on Argyll Street, open Friday and Saturday until 3am',
    description: 'Maya (formerly Luna) is a luxury lounge and members\' style club beneath Inca London at 8-9 Argyll Street, Soho, open Friday and Saturday from 11pm to 3am. Tables and guestlist by request on WhatsApp.',
    longDescription: `Luna is now Maya. The club beneath Inca London at 8-9 Argyll Street, Soho, which people still search for as Luna Club London, Luna London, Luna by INCA or Luna Mayfair, now trades as Maya (also written MAYA). Argyll Street runs beside the London Palladium, and Oxford Circus is the nearest tube station.

Maya is a luxury lounge and members' style club inspired by ancient Mayan culture. It opens on Friday and Saturday nights from 11pm to 3am, and many guests start upstairs with dinner and the show at Inca London, a South American restaurant with a Nikkei kitchen, dancers, acrobats and singers, before heading downstairs.

Entry is 18+ with photo ID. The dress code is smart: heels for ladies, smart shoes and shirts for men, and no sportswear. Guestlist and tables are by request through us, and table prices are confirmed when you book, as they depend on the night, the table and the size of the group. Luna's old prices, music and nights belong to the previous venue and do not apply to Maya.`,
    address: '8-9 Argyll Street, Soho, London W1F 7TF',
    area: 'Soho',
    areas: ['Soho', 'Central London'],
    musicGenres: [],
    openingNights: 'Friday, Saturday',
    closingTime: '3:00am',
    dressCode: 'Smart: heels for ladies, smart shoes and shirts for men. No sportswear. 18+ with photo ID.',
    tableMinimum: 'Price on booking',
    crowd: '18+ with photo ID, dressed up for a lounge and club night beneath Inca London.',
    bestFor: 'Groups who want a dressed-up Friday or Saturday beneath Inca London, often after dinner and the show upstairs.',
    insiderTip: 'Book dinner at Inca London first and move downstairs to Maya afterwards: it is the same building on Argyll Street.',
    whyRanked: 'The luxury lounge club beneath Inca London, a minute from Oxford Circus, open Friday and Saturday until 3am.',
    mapUrl: 'https://maps.google.com/?q=8-9+Argyll+Street+London+W1F+7TF',
    tonightSuitability: 'Open tonight if it is Friday or Saturday: 11pm to 3am, 18+ with photo ID, smart dress. Message us for a table or the guestlist.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist by request through us on Friday and Saturday. Send the names in good time.',
    bestForGroups: 'mixed',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Message us as early as you can for a same-day table; availability is confirmed with the venue.',
    hours: [
      { days: ['Friday', 'Saturday'], opens: '23:00', closes: '03:00' },
    ],
    nearby: ['cirque-le-soir', 'tape-london', '99-regent-street'],
    heroImage: '/gallery/images/fe4414_07f1808f9ba84bdd8fe93d124ef624ae.jpg',
    cardImage: '/gallery/images/fe4414_08ffe6ecd7e64958b22d4b1ab42d1722.jpg',
    galleryImages: ['/gallery/images/fe4414_0901bc84893644f297dce6bab32eedf0.jpg', '/gallery/images/fe4414_0908e40d5430400dbcd1bde279384671.jpg', '/gallery/images/fe4414_091285b805994cfc8a1f60f2da0dcb9c.jpg', '/gallery/images/fe4414_093630378f1e499889ffc7920902d7f6.jpg', '/gallery/images/fe4414_0a9241c0940740cba4cdbc9ec6705847.jpg', '/gallery/images/fe4414_0b0ef282cb324fc59641002ddeb34465.jpg'],
  },
  {
    slug: 'selene-london',
    name: 'Selene London',
    shortName: 'Selene',
    status: 'open',
    tagline: 'Elegant newcomer just north of Oxford Circus, blending refined cocktails with late-night sophistication',
    description: 'Sophisticated Fitzrovia venue just north of Oxford Circus, offering premium cocktails and late-night clubbing in an elegant setting. Tables from £800.',
    longDescription: `Selene London brings a refined elegance to the late-night scene just north of Oxford Circus, on Winsley Street in Fitzrovia, a short walk from Mayfair. The venue positions itself at the intersection of cocktail bar sophistication and nightclub energy: a space where the evening builds gradually from intimate drinks to a full dancefloor experience.

The design is understated luxury. Clean lines, warm materials, and lighting that shifts seamlessly as the venue transitions from its early-evening cocktail bar mode to its late-night club format. The aesthetic is feminine without being exclusive to women. It's a venue that appeals to anyone who appreciates design and atmosphere over volume and spectacle. Alongside the club rooms, Selene also has private bowling lanes, which can be booked together with a table.

The cocktail programme is a genuine draw. Unlike clubs where drinks are an afterthought between bottle service and shots, Selene takes its cocktails seriously. The bartenders are skilled, the ingredients are premium, and the menu changes seasonally. This attracts a crowd that appreciates quality and is willing to pay for it.

As the night progresses, the music builds. The genre leans into sophisticated house and RnB: tracks chosen for taste rather than chart position. The DJs programme the evening as a journey rather than an assault, and the result is a late-night atmosphere that feels grown-up without being boring.

Tables start from £800 and the service is polished. The crowd is well-dressed, predominantly in their late twenties to late thirties, and appreciates the venue's more refined approach. Guestlist is available and the door policy is selective but welcoming to the right crowd.`,
    address: '4 Winsley Street, Fitzrovia, London W1W 8HF',
    area: 'Fitzrovia',
    areas: ['Fitzrovia', 'Central London'],
    musicGenres: ['House', 'RnB', 'Deep House'],
    openingNights: 'Thursday, Friday, Saturday, Sunday',
    closingTime: '4:00am',
    dressCode: 'Smart elegant. Selene\'s refined atmosphere demands equally refined attire. Think polished and sophisticated.',
    tableMinimum: '£800',
    crowd: 'Sophisticated, cocktail-appreciating, design-conscious. Average age 27 to 38.',
    bestFor: 'Couples seeking a sophisticated night out. Groups who appreciate cocktails as much as clubbing. Anyone who wants elegance without stuffiness.',
    insiderTip: 'Arrive early enough to experience the cocktail bar phase: the drinks are excellent and the atmosphere during the transition to club mode is Selene at its best. Thursday is the most intimate night.',
    whyRanked: 'Selene fills a gap just north of Oxford Circus, a short walk from Mayfair, for people who want sophistication and quality across every element of their evening. The cocktail-to-club concept is executed with real finesse.',
    mapUrl: 'https://maps.google.com/?q=Selene+London+4+Winsley+Street',
    tonightSuitability: 'Sophisticated cocktail lounge transitioning to late-night house music. The grown-up option just north of Oxford Circus.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist available. The refined cocktail-bar format makes entry generally straightforward.',
    bestForGroups: 'ladies',
    lastMinuteTableFriendly: true,
    lastMinuteNote: 'Flexible for same-day bookings. The cocktail focus means a more relaxed approach to table reservations.',
    heroImage: '/gallery/images/fe4414_0b515258f9b045329589a7de8017c4ee.jpg',
    cardImage: '/gallery/images/fe4414_0b56407f8e7340daab04b2f48da1b04a.jpg',
    galleryImages: ['/gallery/images/fe4414_0cba03ea5abe4657beb2d4e9b87a2f35.jpg', '/gallery/images/fe4414_0da5b1d362b845eda0fd7208e737c37f.jpg', '/gallery/images/fe4414_0da8a7994beb4cf9a8cbc05f1e3b133a.jpg', '/gallery/images/fe4414_0de6edc0e91842caa94cd80d20c6a200.jpg', '/gallery/images/fe4414_0e5e4e6b5fa641e9a0b8b9fe23d7669f.jpg', '/gallery/images/fe4414_0e78eec042ae483cb581ada1fad923a5.jpg'],
  },
  {
    slug: 'rex-rooms-chelsea',
    name: 'The Rex Rooms',
    shortName: 'Rex Rooms',
    status: 'open',
    metaTitle: 'The Rex Rooms Chelsea: Opening Nights, Hours and Entry',
    metaDescription: 'The Rex Rooms Chelsea opens Monday and Wednesday to Saturday, 11pm to 3am, last entry 2am. Mixed groups who arrive before 11:30pm get in free.',
    hours: [
      { days: ['Monday'], opens: '23:00', closes: '03:00', note: 'Industry Mondays' },
      { days: ['Wednesday'], opens: '23:00', closes: '03:00', note: 'House Wednesday' },
      { days: ['Thursday'], opens: '23:00', closes: '03:00' },
      { days: ['Friday'], opens: '23:00', closes: '03:00', note: 'Scandi Fridays' },
      { days: ['Saturday'], opens: '23:00', closes: '03:00', note: 'Brazilian Saturdays' },
    ],
    hoursNote: 'Last entry is 2am on every open night. The Rex Rooms is closed on Tuesday and Sunday. Nights and hours as of November 2026.',
    entryGuide: {
      heading: 'Is The Rex Rooms Open Tonight?',
      lead: 'The Rex Rooms in Chelsea is open on Monday, Wednesday, Thursday, Friday and Saturday from 11pm to 3am, with last entry at 2am, and is closed on Tuesday and Sunday. As of November 2026, mixed groups who arrive before 11:30pm, in the first half hour, get in free; otherwise guestlist and entry are by request, and any door charge is confirmed when you book. Message us on WhatsApp with your night and your group and we will arrange it.',
      sections: [
        {
          heading: 'Which Nights The Rex Rooms Opens',
          paragraphs: [
            'The Rex Rooms opens five nights a week: Industry Mondays, House Wednesday, Thursday, Scandi Fridays and Brazilian Saturdays. It is closed on Tuesday and Sunday, so it is not an option for a Sunday night out.',
            'Every open night runs from 11pm to 3am, and last entry is 2am, so arrive well before then.',
          ],
        },
        {
          heading: 'How to Get In: Free Entry for Mixed Groups',
          paragraphs: [
            'Doors open at 11pm, and as of November 2026 mixed groups who arrive before 11:30pm get in free. After that, and for other groups, guestlist and entry are by request through us, and any door charge is confirmed when you book.',
            'Send us the night, the number of girls and guys and your arrival time on WhatsApp, and we will come back to you before you set off.',
          ],
        },
        {
          heading: 'What to Bring and What to Wear',
          paragraphs: [
            'The Rex Rooms is 18+, so bring photo ID. Dress smart and stylish and avoid sportswear; the door has the final say.',
          ],
        },
        {
          heading: 'Tables in the Main Room and the King\'s Room',
          paragraphs: [
            'If your group would rather have a table, tables are bookable in both rooms: the Main Room, with the DJ and the bar, and the VIP King\'s Room. Tables start from £1,000 minimum spend.',
          ],
        },
      ],
      faqs: [
        { question: 'Is The Rex Rooms open tonight?', answer: 'It is if tonight is Monday, Wednesday, Thursday, Friday or Saturday. The Rex Rooms opens from 11pm to 3am on those nights and is closed on Tuesday and Sunday.' },
        { question: 'What time does The Rex Rooms open and close?', answer: 'The Rex Rooms opens at 11pm and closes at 3am on Monday, Wednesday, Thursday, Friday and Saturday.' },
        { question: 'What time is last entry at The Rex Rooms?', answer: 'Last entry is 2am on every open night.' },
        { question: 'Is The Rex Rooms open on Sunday?', answer: 'No. As of November 2026, The Rex Rooms is closed on Sunday and Tuesday.' },
        { question: 'Is entry free at The Rex Rooms?', answer: 'As of November 2026, mixed groups who arrive before 11:30pm, in the first half hour after doors open at 11pm, get in free. Otherwise guestlist and entry are by request, and any door charge is confirmed when you book.' },
        { question: 'How old do you have to be to get into The Rex Rooms?', answer: 'The Rex Rooms is 18+, and you need photo ID.' },
        { question: 'Where is The Rex Rooms?', answer: 'At 151 King\'s Road, Chelsea, London SW3 5TX, on the site of the former 151 Club. The nearest tubes are Sloane Square and South Kensington.' },
      ],
    },
    imageAlt: {
      '/gallery/images/rex-rooms-chelsea-bar.jpg': 'The bar at The Rex Rooms, Chelsea, with its hand-carved wooden counter and black and white wave floor',
      '/gallery/images/rex-rooms-chelsea-velvet-booths.jpg': 'Purple velvet booths with silver ice buckets at The Rex Rooms, Chelsea',
      '/gallery/images/rex-rooms-chelsea-entrance.jpg': 'The open doors of The Rex Rooms on the King\'s Road, Chelsea, lit in purple neon',
    },
    tagline: 'Chelsea nightclub on the King\'s Road, open five nights a week from 11pm to 3am, with last entry at 2am',
    description: 'The Rex Rooms is a nightclub at 151 King\'s Road, Chelsea, open Monday and Wednesday to Saturday from 11pm to 3am, last entry 2am. House, Latin and commercial music in two rooms.',
    longDescription: `The Rex Rooms, also called Rex Rooms Chelsea, is a nightclub at 151 King's Road, Chelsea, London SW3 5TX, on the site of the former 151 Club. It opened in March 2025, and the nearest tubes are Sloane Square and South Kensington.

As of November 2026 it opens five nights a week from 11pm to 3am, with last entry at 2am: Industry Mondays, House Wednesday, Thursday, Scandi Fridays and Brazilian Saturdays. It is closed on Tuesday and Sunday. Entry is 18+ with photo ID.

The music is house, Latin and commercial. The resident DJ Tiempo usually plays house and Latin, and DJ Dan usually plays more commercial sets.

There are two rooms. The Main Room has the DJ and the bar, is open to everyone, and is where guests dance and mingle. The VIP King's Room is a more exclusive space where many VIP guests spend their time, with a private-party feel.`,
    address: '151 King\'s Road, Chelsea, London SW3 5TX',
    area: 'Chelsea',
    areas: ['Chelsea'],
    musicGenres: ['House', 'Latin', 'Commercial'],
    openingNights: 'Monday, Wednesday, Thursday, Friday, Saturday',
    closingTime: '3:00am',
    dressCode: 'Smart and stylish. Avoid sportswear. The door has the final say.',
    tableMinimum: '£1,000',
    crowd: '18+ with photo ID. The Main Room is open to everyone and is where guests dance and mingle; the VIP King\'s Room has a more exclusive, private-party feel.',
    bestFor: 'Mixed groups who want a Chelsea night out and can arrive before 11:30pm for free entry, and anyone looking for a club on a Monday or a Wednesday as well as the weekend.',
    insiderTip: 'Arrive early: doors open at 11pm, and as of November 2026 mixed groups who arrive before 11:30pm get in free. Last entry is 2am.',
    whyRanked: 'The Chelsea club on the King\'s Road, open five nights a week including Monday and Wednesday, with two rooms: the Main Room and the VIP King\'s Room.',
    mapUrl: 'https://maps.google.com/?q=The+Rex+Rooms+151+Kings+Road+London+SW3+5TX',
    tonightSuitability: 'Open tonight if it is Monday, Wednesday, Thursday, Friday or Saturday: 11pm to 3am, last entry 2am, 18+ with photo ID. As of November 2026, mixed groups who arrive before 11:30pm get in free.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist and entry are by request through us. As of November 2026, mixed groups who arrive before 11:30pm get in free; any door charge is confirmed when you book.',
    bestForGroups: 'mixed',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Message us on the day and we will check what is available in the Main Room and the King\'s Room. Tables start from £1,000 minimum spend.',
    heroImage: '/gallery/images/rex-rooms-chelsea-bar.jpg',
    cardImage: '/gallery/images/rex-rooms-chelsea-velvet-booths.jpg',
    galleryImages: ['/gallery/images/rex-rooms-chelsea-bar.jpg', '/gallery/images/rex-rooms-chelsea-velvet-booths.jpg', '/gallery/images/rex-rooms-chelsea-entrance.jpg'],
  },
  // Bisou (the club's own site and the owner, 2026-11-22). The club publishes no
  // closing time, age limit or dress code: the hours have no `closes`, and the
  // dress line is our guidance, not its rule. No DJs, events, entry prices or
  // capacity. There are no photos of it yet: the images are general club
  // photographs, labelled as such, and never the maison-close-* files.
  {
    slug: 'bisou-mayfair',
    name: 'Bisou Mayfair',
    shortName: 'Bisou',
    status: 'open',
    metaTitle: 'Bisou London: How to Get In, Guestlist, Tables and ID',
    metaDescription: 'How to get into Bisou, 9 Swallow Street: guestlist by request, tables from £1,000 minimum spend and photo ID. Open Thursday to Saturday from 11pm.',
    hours: [
      { days: ['Thursday', 'Friday', 'Saturday'], opens: '23:00' },
    ],
    hoursNote: 'Bisou is closed from Sunday to Wednesday. The club publishes no closing time, so none is shown. Nights and hours as of November 2026.',
    entryGuide: {
      heading: 'How to Get Into Bisou',
      lead: 'There are two ways into Bisou, the bar and nightclub at 9 Swallow Street in Mayfair: the guestlist, which is by request through us, or a table, from £1,000 minimum spend. Bring valid photo ID, a passport or a driving licence, and dress smart. It opens on Thursday, Friday and Saturday from 11pm until late. Message us on WhatsApp with your night and your group and we will arrange it.',
      sections: [
        {
          heading: 'Guestlist at Bisou: By Request',
          paragraphs: [
            'Guestlist at Bisou is by request. Send us the night, the number of girls and guys and your arrival time on WhatsApp, and we put the request in and come back to you before you set off.',
            'Any entry charge is confirmed when you book. We do not publish an entry price for Bisou, because none is fixed in advance.',
          ],
        },
        {
          heading: 'Tables at Bisou: From £1,000',
          paragraphs: [
            'If your group would rather have a table, tables start from £1,000 minimum spend. No menu is published, so we confirm the details of the table when you book.',
          ],
        },
        {
          heading: 'ID and What to Wear',
          paragraphs: [
            'Bring valid photo ID: a passport or a driving licence. The club publishes no age limit, and the door has the final say.',
            'The club publishes no dress code either. Our guidance, as the service that books it, is to dress smart, as for any Mayfair club, with no sportswear.',
          ],
        },
        {
          heading: 'Nights, Hours and Where the Door Is',
          paragraphs: [
            'Bisou opens three nights a week: Thursday, Friday and Saturday, from 11pm until late. It is closed from Sunday to Wednesday, and the club publishes no closing time.',
            'The door is at 9 Swallow Street, London W1B 4DF, the short lane between Regent Street and Piccadilly. The nearest tube is Piccadilly Circus.',
          ],
        },
      ],
      faqs: [
        { question: 'How do you get into Bisou Mayfair?', answer: 'By guestlist request or by booking a table, both through us. Tables start from £1,000 minimum spend, and any guestlist entry charge is confirmed when you book. Bring valid photo ID and dress smart.' },
        { question: 'Is there a guestlist at Bisou?', answer: 'Yes, by request. Message us on WhatsApp with the night, your group and your arrival time, and we confirm before you set off. Any entry charge is confirmed when you book.' },
        { question: 'How much is a table at Bisou?', answer: 'Tables start from £1,000 minimum spend. We confirm the details of the table when you book.' },
        { question: 'How old do you have to be to get into Bisou?', answer: 'The club publishes no age limit. Bring valid photo ID, a passport or a driving licence; the door has the final say.' },
        { question: 'What should you wear to Bisou?', answer: 'The club publishes no dress code. Our guidance is to dress smart, as for any Mayfair club, with no sportswear. The door has the final say.' },
        { question: 'What nights is Bisou open?', answer: 'Thursday, Friday and Saturday, from 11pm until late. It is closed from Sunday to Wednesday, and the club publishes no closing time.' },
        { question: 'Where is Bisou?', answer: 'At 9 Swallow Street, Mayfair, London W1B 4DF, on the short lane between Regent Street and Piccadilly. The nearest tube is Piccadilly Circus.' },
      ],
    },
    imageAlt: {
      '/gallery/images/fe4414_407bdf6a1f044803832c867cc694c953.jpg': 'A crowd dancing in blue haze under ceiling-hung speakers: a general club photograph',
    },
    sameStreet: ['99-regent-street'],
    tagline: 'Bar and nightclub on Swallow Street: guestlist by request, tables from £1,000, Thursday to Saturday from 11pm until late',
    description: 'Bisou is a bar and nightclub at 9 Swallow Street, Mayfair, open Thursday to Saturday from 11pm until late. House music, guestlist by request and tables from £1,000 minimum spend. Book on WhatsApp.',
    longDescription: `Bisou, also searched for as Bisou London and Bisou Club Mayfair, is a bar and nightclub at 9 Swallow Street, Mayfair, London W1B 4DF. Swallow Street is the short lane between Regent Street and Piccadilly, and the nearest tube is Piccadilly Circus. It opened in 2026.

As of November 2026 it opens three nights a week, Thursday, Friday and Saturday, from 11pm until late, and it is closed from Sunday to Wednesday. The club publishes no closing time, so none is given here.

The music is house. Bisou describes itself as an audiophile space, and the room runs on a Void Acoustics sound system tuned to it. The address was Sibylla's, the 1966 club part-owned by George Harrison.

There are no photographs of Bisou on this site yet. The pictures shown with it are general club photographs, not the room at 9 Swallow Street.`,
    address: '9 Swallow Street, Mayfair, London W1B 4DF',
    area: 'Mayfair',
    areas: ['Mayfair', 'Central London'],
    musicGenres: ['House'],
    openingNights: 'Thursday, Friday, Saturday',
    closingTime: 'Not published',
    dressCode: 'The club publishes no dress code. Our guidance, as the service that books it: dress smart, as for any Mayfair club, with no sportswear. The door has the final say.',
    tableMinimum: '£1,000',
    crowd: 'Bisou opened in 2026, so we make no claims about its regulars yet. What is known: the music is house, you need valid photo ID, and the club publishes no age limit.',
    bestFor: 'Anyone who wants house music in Mayfair on a Thursday, Friday or Saturday, on the guestlist by request or at a table from £1,000 minimum spend.',
    insiderTip: 'Sort the way in before you travel: the guestlist is by request, so message us first. Bring a passport or a driving licence.',
    whyRanked: 'A bar and nightclub that opened in 2026 on Swallow Street, with house music on a Void Acoustics sound system tuned to the room.',
    mapUrl: 'https://maps.google.com/?q=9+Swallow+Street+London+W1B+4DF',
    tonightSuitability: 'Open tonight if it is Thursday, Friday or Saturday: doors at 11pm, until late. Guestlist by request and tables from £1,000 minimum spend. Bring photo ID.',
    guestlistRealistic: true,
    guestlistNote: 'Guestlist is by request through us. Any entry charge is confirmed when you book.',
    bestForGroups: 'all',
    lastMinuteTableFriendly: false,
    lastMinuteNote: 'Message us on the day and we will check what is available. Tables start from £1,000 minimum spend.',
    heroImage: '/gallery/images/fe4414_407bdf6a1f044803832c867cc694c953.jpg',
    cardImage: '/gallery/images/fe4414_407bdf6a1f044803832c867cc694c953.jpg',
    galleryImages: [],
  },
];

export function getClubBySlug(slug: string): Club | undefined {
  return clubs.find(c => c.slug === slug);
}

/** Short status label for lists and markdown. */
export function clubStatusLabel(club: Club): string {
  if (club.status === 'permanently-closed') return 'Permanently closed';
  return 'Open';
}

/** Music for lists: renamed venues have no confirmed music yet. */
export function musicLabel(club: Club): string {
  return club.musicGenres.length > 0 ? club.musicGenres.join(', ') : 'Music to be confirmed';
}

/** "Tables from £600", or a price-on-request line when no minimum is confirmed. */
export function tablesFromLabel(club: Club): string {
  return club.tableMinimum.startsWith('£') ? `Tables from ${club.tableMinimum}` : 'Table prices on request';
}

/** "Closes at 3:00am", or a to-be-confirmed line when no closing time is confirmed. */
export function closesLabel(club: Club): string {
  if (/\d/.test(club.closingTime)) return `Closes at ${club.closingTime}`;
  // A club that publishes no closing time (its hours are "until late").
  if (/not published/i.test(club.closingTime)) return 'Open until late';
  return 'Closing time to be confirmed';
}

/** "11pm to 4am", or "11pm until late" for a slot with no published closing time. */
export function slotHoursLabel(slot: OpeningSlot): string {
  return slot.closes
    ? `${clockLabel(slot.opens)} to ${clockLabel(slot.closes)}`
    : `${clockLabel(slot.opens)} until late`;
}

/** "99 Regent Street (formerly Cuckoo Club)" for an open venue that changed name, otherwise the name. */
export function nameWithPrevious(club: Club): string {
  return club.previousName ? `${club.name} (formerly ${club.previousName})` : club.name;
}

/** Alt text for one of a club's photos: the named room when we know it, otherwise the fallback. */
export function imageAltFor(club: Club, src: string, fallback: string): string {
  return club.imageAlt?.[src] ?? fallback;
}

export const WEEKDAYS: Weekday[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** "11pm", "4am" or "3:45am" from a 24-hour time such as "23:00". */
export function clockLabel(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? 'am' : 'pm';
  return m ? `${hour}:${String(m).padStart(2, '0')}${suffix}` : `${hour}${suffix}`;
}

/** Monday to Sunday for the opening-hours table. `hours` is null on a night the venue is closed. */
export function weeklyHours(club: Club): { day: Weekday; hours: string | null; note?: string }[] {
  const slots = club.hours ?? [];
  return WEEKDAYS.map((day) => {
    const slot = slots.find((s) => s.days.includes(day));
    return slot
      ? { day, hours: slotHoursLabel(slot), note: slot.note }
      : { day, hours: null };
  });
}

/** "11pm to 4am" when every open night keeps the same hours, otherwise null. */
export function sharedHoursLabel(club: Club): string | null {
  const labels = new Set((club.hours ?? []).map(slotHoursLabel));
  return labels.size === 1 ? [...labels][0] : null;
}

/** Nights grouped by identical hours, Monday first, for structured data. */
export function hoursByTime(club: Club): { days: Weekday[]; opens: string; closes?: string }[] {
  const groups = new Map<string, { days: Weekday[]; opens: string; closes?: string }>();
  for (const slot of club.schemaHours ?? club.hours ?? []) {
    if (slot.select) continue;
    const key = `${slot.opens}-${slot.closes ?? ''}`;
    const group = groups.get(key) ?? { days: [], opens: slot.opens, closes: slot.closes };
    group.days.push(...slot.days);
    groups.set(key, group);
  }
  return [...groups.values()].map((g) => ({ ...g, days: WEEKDAYS.filter((d) => g.days.includes(d)) }));
}

export function getOpenClubs(): Club[] {
  return clubs.filter(c => c.status === 'open');
}

export function getClosedClubs(): Club[] {
  return clubs.filter(c => c.status === 'permanently-closed');
}

export function getClubsByArea(area: string): Club[] {
  return clubs.filter(c => c.status === 'open' && c.areas.includes(area));
}

export function getClubsByGenre(genre: string): Club[] {
  return clubs.filter(c => c.status === 'open' && c.musicGenres.some(g => g.toLowerCase() === genre.toLowerCase()));
}

export function getClubsByDay(day: string): Club[] {
  return clubs.filter(c =>
    c.status === 'open' &&
    c.openingNights.toLowerCase().includes(day.toLowerCase())
  );
}

export function getCurrentDayName(): string {
  return new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    timeZone: 'Europe/London',
  });
}

export function getClubsOpenTonight(): Club[] {
  return getClubsByDay(getCurrentDayName());
}

export function getFridayClubs(): Club[] {
  return getClubsByDay('Friday');
}

export function getSaturdayClubs(): Club[] {
  return getClubsByDay('Saturday');
}

export function getSundayClubs(): Club[] {
  return getClubsByDay('Sunday');
}

export function getGuestlistFriendlyClubs(): Club[] {
  return getOpenClubs().filter(c => c.guestlistRealistic);
}

export function getLastMinuteTableClubs(): Club[] {
  return getOpenClubs().filter(c => c.lastMinuteTableFriendly);
}

export function getWhatsAppTonightUrl(clubName?: string): string {
  const club = clubName ? clubName : '(open to suggestions)';
  const message = encodeURIComponent(
    `Hi, I need a table TONIGHT. Found you on londonclubstonight.com.\n\nClub: ${club}\nGroup size:\nArrival time:`
  );
  return `https://wa.me/${WHATSAPP_TABLE_NUMBER}?text=${message}`;
}

export function getWhatsAppGuestlistTonightUrl(clubName?: string): string {
  const club = clubName ? clubName : '(open to suggestions)';
  const message = encodeURIComponent(
    `Hi, can I get on a guestlist TONIGHT? Found you on londonclubstonight.com.\n\nClub: ${club}\nNumber of girls:\nNumber of guys:\nArrival time:`
  );
  return `https://wa.me/${WHATSAPP_GUESTLIST_NUMBER}?text=${message}`;
}
