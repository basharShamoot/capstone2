// This is an ordinary JavaScript array, not a database or backend call.
// Edit these values to practise changing the flights displayed on the page.
export const flights = [
  {
    id: 'SF201', airline: 'Royal Jordanian', airlineInitials: 'RJ',
    from: 'Amman', fromCode: 'AMM', to: 'Istanbul', toCode: 'IST',
    date: '2027-01-15', departure: '09:30', arrival: '12:00',
    duration: '2h 30m', price: 185, seats: 12,
  },
  {
    id: 'SF305', airline: 'EgyptAir', airlineInitials: 'MS',
    from: 'Amman', fromCode: 'AMM', to: 'Cairo', toCode: 'CAI',
    date: '2027-01-18', departure: '14:00', arrival: '15:30',
    duration: '1h 30m', price: 140, seats: 8,
  },
  {
    id: 'SF217', airline: 'Turkish Airlines', airlineInitials: 'TK',
    from: 'Amman', fromCode: 'AMM', to: 'Istanbul', toCode: 'IST',
    date: '2027-01-15', departure: '18:15', arrival: '20:50',
    duration: '2h 35m', price: 210, seats: 24,
  },
  {
    id: 'SF411', airline: 'Emirates', airlineInitials: 'EK',
    from: 'Amman', fromCode: 'AMM', to: 'Dubai', toCode: 'DXB',
    date: '2027-01-22', departure: '08:00', arrival: '12:00',
    duration: '3h', price: 230, seats: 0,
  },
];

export const destinations = [
  { city: 'Istanbul', code: 'IST', price: 185, date: '2027-01-15', image: '/images/destinations/istanbul.jpg', country: 'Türkiye', imageAlt: 'The Blue Mosque in Istanbul at sunset', description: 'Culture, waterfronts, and a city full of stories.' },
  { city: 'Cairo', code: 'CAI', price: 140, date: '2027-01-18', image: '/images/destinations/cairo.jpg', country: 'Egypt', imageAlt: 'Historic mosques overlooking Cairo', description: 'Ancient landmarks and a vibrant city escape.' },
  { city: 'Dubai', code: 'DXB', price: 230, date: '2027-01-22', image: '/images/destinations/dubai.jpg', country: 'United Arab Emirates', imageAlt: 'Dubai skyline and Burj Khalifa at sunset', description: 'Modern skylines and a change of pace.' },
];
