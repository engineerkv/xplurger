/**
 * Explurge-In locations data
 */

export interface ExplurgeInLocation {
  id: string
  name: string
  address: string
  thumbnail: string
  explurgeIns: number
  rating?: number
  distance: number
  category?: 'cafe' | 'tourist' | 'all'
}

export const EXPLURGE_IN_LOCATIONS: ExplurgeInLocation[] = [
  {
    id: '1',
    name: 'Rajwadi Rajputana Nonveg Restaurant',
    address: 'circle, opp. Hp pump, Raipura, Kota, Rajasthan 324004, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 1,
    rating: 4.8,
    distance: 0.04,
    category: 'cafe',
  },
  {
    id: '2',
    name: 'Vpirates café & rooftop',
    address: '1st Floor, PANA DEVI TOWER, PANI KI TANKI K PASS, chowraha, Raipura',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 0,
    rating: 5.3,
    distance: 0.07,
    category: 'cafe',
  },
  {
    id: '3',
    name: 'Hotel maa ratan palace',
    address: '5V2W+C82, Thekra, Kota, Rajasthan 324004, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 0,
    rating: 4.3,
    distance: 0.15,
    category: 'cafe',
  },
  {
    id: '4',
    name: 'Raj marriage garden',
    address: '4WW4+W66, Gayatri Vihar, Raipura, Kota, Rajasthan 324004, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 0,
    rating: 2.0,
    distance: 0.52,
    category: 'tourist',
  },
  {
    id: '5',
    name: 'Crocodile view point',
    address: '5W62+QX, Rajnagar, Rajasthan 324003, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 0,
    rating: 3.0,
    distance: 0.79,
    category: 'tourist',
  },
  {
    id: '6',
    name: 'Green farm resort',
    address: '5W76+7MM, Rajnagar, Kanwarpura, Rajasthan 324004, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 0,
    rating: 5.3,
    distance: 1.18,
    category: 'tourist',
  },
  {
    id: '7',
    name: 'Turning Point by Anand shekhawati',
    address: '4WR8+66W, Dhakarkheri, Rajasthan 324004, India',
    thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    explurgeIns: 0,
    rating: 4.5,
    distance: 1.29,
    category: 'cafe',
  },
]

