// Mock data for The Park at 14th app

export const currentUser = {
  id: '1',
  name: 'Julian',
  firstName: 'Julian',
  lastName: 'Thompson',
  email: 'michael@example.com',
  phone: '+1 (202) 555-0147',
  avatar:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  memberSince: '2023',
  tier: 'Silver' as const,
  visits: 47,
  totalSpend: 28500,
  preferences: {
    seating: 'Booth',
    dietary: ['None'],
  },
};

export const events = [
  {
    id: '1',
    title: 'NEWPERCENT: A Christmas Movie',
    subtitle: 'A Christmas Sweater Party',
    date: 'Tonight',
    time: '8 PM - 3 AM',
    dj: 'New Percent DJs',
    dressCode: 'Christmas Sweater',
    genre: 'Holiday Vibes',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop',
    attendees: 312,
    isFeatured: true,
    presenter: 'New Percent',
  },
  {
    id: '2',
    title: 'NYE 2026',
    subtitle: 'Ring in the New Year at The Park',
    date: 'Tuesday, Dec 31',
    time: '9 PM - 4 AM',
    dj: 'High Status Ent.',
    dressCode: 'Upscale / Black Tie Optional',
    genre: 'Hip-Hop / R&B / Top 40',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop',
    attendees: 500,
    isFeatured: true,
    presenter: 'High Status Ent.',
    ticketUrl: 'park14.com',
    tablePhone: '202.550.0XXX',
  },
  {
    id: '3',
    title: 'Friday Night Lights',
    subtitle: 'Presented by High Status Ent.',
    date: 'Friday, Dec 13',
    time: '10 PM - 3 AM',
    dj: 'High Status Ent.',
    dressCode: 'Upscale Casual',
    genre: 'R&B / Hip-Hop',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop',
    attendees: 234,
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Sunday Brunch',
    subtitle: 'Bottomless Vibes',
    date: 'Sunday, Dec 8',
    time: '11 AM - 4 PM',
    dj: 'DJ Soul',
    dressCode: 'Smart Casual',
    genre: 'Neo-Soul / Throwbacks',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop',
    attendees: 156,
    isFeatured: false,
  },
  {
    id: '5',
    title: 'Power Dinner Thursday',
    subtitle: 'Executive Networking',
    date: 'Thursday, Dec 12',
    time: '6 PM - 10 PM',
    dj: 'Live Jazz Trio',
    dressCode: 'Business Casual',
    genre: 'Jazz / Lounge',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
    attendees: 89,
    isFeatured: false,
  },
];

export const upcomingReservation = {
  id: 'res-001',
  event: events[0],
  table: 'Mezzanine - Booth 12',
  floor: '2nd Floor',
  guests: 6,
  minSpend: 1500,
  deposit: 300,
  time: '10:30 PM',
  confirmationCode: 'PARK-2024-1206',
};

// Helper function for image URLs
const img = (url: string, w = 1400, h = 2100) =>
  `${url}${url.includes('?') ? '&' : '?'}auto=format&fit=crop&w=${w}&h=${h}&q=80`;

// -----------------------------
// Explore / Partners
// -----------------------------
export const galleryPhotos = [
  {
    id: '1',
    url: img('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7', 800, 800),
    event: 'Late Night Friday',
    date: 'Nov 29',
  },
  {
    id: '2',
    url: img('https://images.unsplash.com/photo-1514525253161-7a46d19cd819', 800, 800),
    event: 'Late Night Friday',
    date: 'Nov 29',
  },
  {
    id: '3',
    url: img('https://images.unsplash.com/photo-1492684223066-81342ee5ff30', 800, 800),
    event: 'VIP Saturday',
    date: 'Nov 30',
  },
  {
    id: '4',
    url: img('https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec', 800, 800),
    event: 'VIP Saturday',
    date: 'Nov 30',
  },
  {
    id: '5',
    url: img('https://images.unsplash.com/photo-1470225620780-dba8ba36b745', 800, 800),
    event: 'Sunday Brunch',
    date: 'Dec 1',
  },
  {
    id: '6',
    url: img('https://images.unsplash.com/photo-1504196606672-aef5c9cefc7', 800, 800),
    event: 'Sunday Brunch',
    date: 'Dec 1',
  },
] as const;

export const partnerRestaurants = [
  {
    id: '1',
    name: 'La Diplomate',
    cuisine: 'French Brasserie',
    distance: '0.3 mi',
    priceRange: '$$$',
    image: img('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4', 800, 800),
    discount: '15% off for Park Members',
  },
  {
    id: '2',
    name: 'Le DeSales',
    cuisine: 'Modern American',
    distance: '0.5 mi',
    priceRange: '$$$$',
    image: img('https://images.unsplash.com/photo-1559339352-11d035aa65de', 800, 800),
    discount: '10% off for Park Members',
  },
  {
    id: '3',
    name: "Dauphine's",
    cuisine: 'New Orleans',
    distance: '0.4 mi',
    priceRange: '$$$',
    image: img('https://images.unsplash.com/photo-1555396273-367ea4eb4db5', 800, 800),
    discount: 'Free appetizer with dinner',
  },
] as const;

export const partnerHotels = [
  {
    id: '1',
    name: 'The LINE DC',
    stars: 4,
    distance: '0.2 mi',
    image: img('https://images.unsplash.com/photo-1566073771259-6a8506099945', 900, 650),
    discount: '20% off room rates',
  },
  {
    id: '2',
    name: 'Eaton DC',
    stars: 4,
    distance: '0.6 mi',
    image: img('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb', 900, 650),
    discount: '15% off room rates',
  },
  {
    id: '3',
    name: 'The Darcy',
    stars: 5,
    distance: '0.8 mi',
    image: img('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa', 900, 650),
    discount: 'Complimentary upgrade',
  },
] as const;

export const nearbyExperiences = [
  {
    id: '1',
    name: 'Kennedy Center',
    type: 'Performing Arts',
    image: img('https://images.unsplash.com/photo-1507676184212-d03ab07a01bf', 900, 650),
  },
  {
    id: '2',
    name: 'The Wharf',
    type: 'Waterfront District',
    image: img('https://images.unsplash.com/photo-1469474968028-56623f02e42e', 900, 650),
  },
  {
    id: '3',
    name: 'National Mall',
    type: 'Landmarks',
    image: img('https://images.unsplash.com/photo-1501466044931-62695aada8e9', 900, 650),
  },
  {
    id: '4',
    name: 'Georgetown',
    type: 'Shopping & Dining',
    image: img('https://images.unsplash.com/photo-1519999482648-25049ddd37b1', 900, 650),
  },
] as const;

// -----------------------------
// Explore Articles & News
// -----------------------------
export const exploreArticles = [
  {
    id: '1',
    title: "DC's Best Late-Night Dining Spots",
    source: 'Washingtonian',
    image: img('https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 800, 600),
    url: '#',
    category: 'Dining',
  },
  {
    id: '2',
    title: 'The Rise of Premium Nightlife in DC',
    source: 'Washington Post',
    image: img('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7', 800, 600),
    url: '#',
    category: 'Nightlife',
  },
  {
    id: '3',
    title: 'Best Cocktail Bars in the District',
    source: 'Eater DC',
    image: img('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b', 800, 600),
    url: '#',
    category: 'Drinks',
  },
  {
    id: '4',
    title: "Winter Events You Can't Miss",
    source: 'DC Magazine',
    image: img('https://images.unsplash.com/photo-1492684223066-81342ee5ff30', 800, 600),
    url: '#',
    category: 'Events',
  },
] as const;

// -----------------------------
// Member Discounts at Partner Locations
// -----------------------------
export const memberDiscounts = [
  {
    id: '1',
    partner: 'La Diplomate',
    discount: '15% Off Dinner',
    description: 'Redeem by scanning your Park Membership card at checkout.',
    validUntil: 'Dec 31, 2024',
    code: 'PARK15',
  },
  {
    id: '2',
    partner: 'The LINE DC',
    discount: '20% Off Room Rates',
    description: 'Redeem by scanning your Park Membership card at the front desk.',
    validUntil: 'Jan 31, 2025',
    code: 'PARK20',
  },
  {
    id: '3',
    partner: "Dauphine's",
    discount: 'Free Appetizer',
    description: 'Redeem by scanning your Park Membership card after ordering.',
    validUntil: 'Dec 31, 2024',
    code: 'PARKAPP',
  },
  {
    id: '4',
    partner: 'Georgetown Valet',
    discount: '50% Off Parking',
    description: 'Redeem by scanning your Park Membership card when you arrive.',
    validUntil: 'Ongoing',
    code: 'PARK50',
  },
] as const;

// -----------------------------
// Notifications
// -----------------------------
export const notifications = [
  {
    id: '1',
    title: 'Your table is ready',
    message: 'Booth 12 on the Mezzanine is waiting for you',
    time: '2 hours',
    read: false,
  },
  {
    id: '2',
    title: 'Flash Sale',
    message: '$250 Moët Rosé until 11 PM tonight!',
    time: '5 hours',
    read: false,
  },
  {
    id: '3',
    title: 'Photos Available',
    message: 'New photos from last Friday are up!',
    time: '2 days',
    read: true,
  },
] as const;

// -----------------------------
// Membership Tiers
// -----------------------------
export const membershipTiers = [
  {
    id: 'guest',
    name: 'Guest',
    price: 0,
    priceLabel: 'Free',
    billingCycle: null,
    color: 'from-zinc-500 to-zinc-700',
    description: 'Basic access to The Park experience',
    guestsAllowed: 2,
    perks: [
      { title: 'Digital Pass', description: 'Access your pass from your phone anytime' },
      { title: 'Event RSVPs', description: 'RSVP to free events and get on the guestlist' },
      {
        title: 'Up to 2 Guests Per Night',
        description: 'Bring friends to enjoy The Park with you',
      },
      { title: 'Mobile Ordering', description: 'Order drinks from your table' },
      { title: 'Event Notifications', description: 'Stay updated on upcoming events and specials' },
    ],
  },
  {
    id: 'bronze',
    name: 'Bronze',
    price: 49,
    priceLabel: '$100/month',
    billingCycle: 'monthly',
    color: 'from-amber-700 to-amber-900',
    description: 'Enhanced perks for regular visitors',
    guestsAllowed: 3,
    perks: [
      {
        title: '3 Free Drinks Every Day',
        description: 'Daily redemption included with membership',
      },
      {
        title: 'Exclusive Events',
        description: 'Priority access to big premiere / headline events',
      },
      { title: 'Discounted Brunch', description: 'Member pricing for brunch' },
      { title: 'Networking Events', description: 'Member-only meetups and curated socials' },
      {
        title: 'Coworking Space Access',
        description: 'Tuesday–Friday 10am–6pm (Friday closes 4pm)',
      },
      {
        title: 'Complimentary Dinner Thursdays',
        description: 'First 400 members to secure a table (table required)',
      },
      { title: 'Priority Reservations', description: 'Book tables up to 14 days in advance' },
      {
        title: '10% Off Drinks',
        description: 'Save on cocktails, bottles, and more throughout the night',
      },
      { title: 'Birthday Bottle', description: 'Complimentary bottle during your birthday month' },
      { title: 'Up to 3 Guests Per Night', description: 'Bring more friends to enjoy The Park' },
      { title: 'Priority Check-in', description: 'Dedicated line for faster entry' },
      { title: 'Early Event Access', description: 'Get notified and RSVP before general release' },
    ],
  },
  {
    id: 'silver',
    name: 'Silver',
    price: 149,
    priceLabel: '$149/month',
    billingCycle: 'monthly',
    color: 'from-slate-300 to-slate-500',
    description: 'Premium experience for VIP treatment',
    guestsAllowed: 5,
    perks: [
      {
        title: '3 Free Drinks Every Day',
        description: 'Daily redemption included with membership',
      },
      {
        title: 'Exclusive Events',
        description: 'Priority access to big premiere / headline events',
      },
      { title: 'Discounted Brunch', description: 'Member pricing for brunch' },
      { title: 'Networking Events', description: 'Member-only meetups and curated socials' },
      {
        title: 'Coworking Space Access',
        description: 'Tuesday–Friday 10am–6pm (Friday closes 4pm)',
      },
      {
        title: 'Complimentary Dinner Thursdays',
        description: 'First 400 members to secure a table (table required)',
      },
      { title: 'Skip the Line', description: 'Express entry at the door, always' },
      {
        title: '15% Off Bottles & More',
        description: 'Bottles, cocktails, and merchandise included',
      },
      { title: 'Complimentary Cocktail', description: 'One complimentary cocktail per visit' },
      { title: 'VIP Events Access', description: 'Exclusive invite-only events and parties' },
      { title: 'Up to 5 Guests Per Night', description: 'Your full crew gets the VIP treatment' },
      { title: 'Priority Walk-in Seating', description: 'First available table when you arrive' },
      { title: 'Dedicated Host', description: 'Personal point of contact for reservations' },
      { title: 'Complimentary Coat Check', description: 'Never wait or pay for coat check' },
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 499,
    priceLabel: '$200/month',
    billingCycle: 'monthly',
    color: 'from-yellow-500 to-yellow-700',
    description: 'The ultimate Park experience',
    guestsAllowed: 8,
    perks: [
      {
        title: '3 Free Drinks Every Day',
        description: 'Daily redemption included with membership',
      },
      {
        title: 'Exclusive Events',
        description: 'Priority access to big premiere / headline events',
      },
      { title: 'Discounted Brunch', description: 'Member pricing for brunch' },
      { title: 'Networking Events', description: 'Member-only meetups and curated socials' },
      {
        title: 'Coworking Space Access',
        description: 'Tuesday–Friday 10am–6pm (Friday closes 4pm)',
      },
      {
        title: 'Complimentary Dinner Thursdays',
        description: 'First 400 members to secure a table (table required)',
      },
      { title: 'Personal Concierge', description: '24/7 access to your dedicated concierge' },
      { title: '20% Off Everything', description: 'Maximum savings on all purchases' },
      { title: 'Free Bottle Monthly', description: 'Choice of select premium bottles each month' },
      { title: 'Exclusive Private Parties', description: 'Access to Gold-only events' },
      { title: 'Up to 8 Guests Per Night', description: 'Bring your entire party' },
      { title: 'Reserved Parking', description: 'Dedicated parking spot on event nights' },
      { title: 'Personal Host Greeting', description: 'Greeted by name at the door' },
      { title: 'Priority Table Selection', description: 'First choice of premium tables' },
      {
        title: 'Complimentary Bottle Service Setup',
        description: 'Waived setup fees on all tables',
      },
      { title: 'Annual Private Event', description: 'Host one private event per year at The Park' },
    ],
  },
] as const;
