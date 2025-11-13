/**
 * Tag People users data
 */

import { REAL_NAMES } from './users'

export interface TagPeopleUser {
  id: string
  name: string
  username: string
  avatar: string
  location: string
  distance: number
  isFollowed: boolean
}

export const TAG_PEOPLE_USERS: TagPeopleUser[] = [
  {
    id: '1',
    name: 'Kanpur Boy',
    username: 'kanpur_boy',
    avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    location: 'Kanpur, India',
    distance: 8,
    isFollowed: true,
  },
  {
    id: '2',
    name: 'Kanpur Ka Rider',
    username: 'kanpur_ka_rider',
    avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    location: 'Kanpur, India',
    distance: 4,
    isFollowed: true,
  },
  {
    id: '3',
    name: 'Bhawna Karki',
    username: 'bhawna_karki',
    avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    location: 'Dehra Dun, India',
    distance: 2800,
    isFollowed: true,
  },
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `user-${i + 4}`,
    name: REAL_NAMES[i % REAL_NAMES.length],
    username: REAL_NAMES[i % REAL_NAMES.length].toLowerCase().replace(/\s+/g, '_'),
    avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
    location: 'Various Locations, India',
    distance: Math.floor(Math.random() * 1000) + 10,
    isFollowed: Math.random() > 0.5,
  })),
]

