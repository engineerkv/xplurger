/**
 * Traveling To destinations data
 */

export interface TravelingToDestination {
  id: string
  name: string
  location: string
  thumbnail: string
  explurgeIns: number
  rating?: number
  distance: number
  isBucketList: boolean
}

export const TRAVELING_TO_DESTINATIONS: TravelingToDestination[] = [
  {
    id: '1',
    name: 'Mubarakpur',
    location: 'Gujarat, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 2,
    distance: 237.26,
    isBucketList: true,
  },
  {
    id: '2',
    name: 'Liqd',
    location: 'Mahajan Complex, Shreshtha Vihar, Market, Delhi, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 2,
    distance: 257.60,
    isBucketList: true,
  },
  {
    id: '3',
    name: 'Mumbai',
    location: 'Mumbai, 400075, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 1981,
    rating: 4.5,
    distance: 460.24,
    isBucketList: false,
  },
  {
    id: '4',
    name: 'Goa',
    location: 'Goa, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 82,
    rating: 4.6,
    distance: 690.34,
    isBucketList: false,
  },
  {
    id: '5',
    name: 'Haridwar',
    location: 'Uttarakhand, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 1773,
    rating: 4.6,
    distance: 359.19,
    isBucketList: false,
  },
  {
    id: '6',
    name: 'Switzerland',
    location: '',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 12,
    rating: 4.8,
    distance: 3935.68,
    isBucketList: false,
  },
  {
    id: '7',
    name: 'India',
    location: 'India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 90960,
    rating: 4.5,
    distance: 256.50,
    isBucketList: false,
  },
  {
    id: '8',
    name: 'Braj meena',
    location: 'Gangapur, Narayanpur, Rajasthan',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 18674,
    rating: 3.9,
    distance: 95.11,
    isBucketList: false,
  },
]

