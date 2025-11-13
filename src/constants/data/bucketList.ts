/**
 * Bucket List items data
 */

export interface BucketListItem {
  id: string
  name: string
  address: string
  thumbnail: string
  explurgeIns: number
  rating: number
  distance: number
  category: 'cafe' | 'tourist' | 'all'
  isCompleted: boolean
  country: string
}

export const BUCKET_LIST_ITEMS: BucketListItem[] = [
  {
    id: '1',
    name: 'The Victoria Palace',
    address: 'Mangyawas Road, Manyawas, Ext, Mansarovar, Jaipur, Rajasthan, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/400/300`,
    explurgeIns: 4,
    rating: 4.5,
    distance: 118.57,
    category: 'tourist',
    isCompleted: false,
    country: 'India',
  },
  {
    id: '2',
    name: 'Mubarakpur',
    address: 'Gujarat, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/400/300`,
    explurgeIns: 2,
    rating: 2.0,
    distance: 237.26,
    category: 'tourist',
    isCompleted: false,
    country: 'India',
  },
  {
    id: '3',
    name: 'Liqd',
    address: 'Mahajan Complex, Shreshtha Vihar, Market, Delhi, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/400/300`,
    explurgeIns: 2,
    rating: 2.0,
    distance: 257.6,
    category: 'cafe',
    isCompleted: false,
    country: 'India',
  },
  {
    id: '4',
    name: 'Taj Mahal',
    address: 'Agra, Uttar Pradesh, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/400/300`,
    explurgeIns: 15000,
    rating: 4.8,
    distance: 350.0,
    category: 'tourist',
    isCompleted: true,
    country: 'India',
  },
]

