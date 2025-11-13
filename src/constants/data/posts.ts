/**
 * Post-related constants
 * Captions, hashtags, locations, and other post data
 */

import type { Location } from '../../store/slices/postsSlice'

export const LOCATIONS: Location[] = [
  { name: 'Devagange Temple', lat: 12.3052, lng: 76.6552, address: 'Karnataka, India' },
  { name: 'Aurangabad Caves', lat: 19.8762, lng: 75.3433, address: 'Aurangabad, Maharashtra' },
  { name: 'Golden Temple', lat: 31.6200, lng: 74.8765, address: 'Amritsar, Punjab' },
  { name: 'Taj Mahal', lat: 27.1751, lng: 78.0421, address: 'Agra, Uttar Pradesh' },
  { name: 'Gateway of India', lat: 18.9220, lng: 72.8347, address: 'Mumbai, Maharashtra' },
  { name: 'Hawa Mahal', lat: 26.9239, lng: 75.8267, address: 'Jaipur, Rajasthan' },
  { name: 'Red Fort', lat: 28.6562, lng: 77.2410, address: 'Delhi' },
  { name: 'Mysore Palace', lat: 12.3052, lng: 76.6552, address: 'Mysore, Karnataka' },
  { name: 'Victoria Memorial', lat: 22.5448, lng: 88.3426, address: 'Kolkata, West Bengal' },
  { name: 'Meenakshi Temple', lat: 9.9196, lng: 78.1194, address: 'Madurai, Tamil Nadu' },
  { name: 'Charminar', lat: 17.3616, lng: 78.4747, address: 'Hyderabad, Telangana' },
  { name: 'Lotus Temple', lat: 28.5535, lng: 77.2588, address: 'Delhi' },
  { name: 'Ajanta Caves', lat: 20.5519, lng: 75.7033, address: 'Aurangabad, Maharashtra' },
  { name: 'Ellora Caves', lat: 20.0264, lng: 75.1792, address: 'Aurangabad, Maharashtra' },
  { name: 'Konark Sun Temple', lat: 19.8876, lng: 86.0945, address: 'Puri, Odisha' },
]

export const POST_CAPTIONS = [
  'Beautiful sunset vibes 🌅✨ The way the colors blend in the sky is absolutely mesmerizing. Every sunset reminds me that endings can be beautiful too. Nature has a way of painting the most incredible masterpieces, and I feel so lucky to witness moments like these. The peace and tranquility of this moment is something I\'ll cherish forever.',
  'New recipe alert! 🍝 This pasta is absolutely delicious! I spent hours perfecting this recipe, and I\'m so excited to share it with you all. The secret is in the fresh ingredients and taking your time with the sauce. Cooking has become such a therapeutic activity for me, and there\'s nothing quite like the satisfaction of creating something amazing from scratch.',
  'Morning workout complete! 💪 Feeling energized! Started my day with an intense session at the gym, and I\'m already feeling the positive effects. Consistency is key when it comes to fitness, and I\'m proud of myself for sticking to my routine. Remember, progress isn\'t always visible immediately, but every workout counts towards your goals.',
  'Captured this amazing moment 📸 Nature never fails to amaze me. The intricate details, the vibrant colors, the perfect composition - everything came together beautifully. Photography has taught me to see the world differently, to notice the small moments that often go unnoticed. This shot represents hours of waiting for the perfect light, and it was worth every second.',
  'Weekend adventures begin! 🏔️ There\'s something magical about escaping the city and immersing yourself in nature. The fresh mountain air, the breathtaking views, and the sense of freedom - this is what life is all about. Adventure doesn\'t have to be grand; sometimes it\'s just about exploring new places and creating memories that last a lifetime.',
  'Just reviewed the latest tech gadget! Check it out 🔥 This device has completely changed how I work and play. The innovation in technology never ceases to amaze me. From the sleek design to the powerful performance, every detail has been carefully crafted. If you\'re looking for something that combines style and functionality, this might be exactly what you need.',
  'New outfit, who dis? 👗✨ Fashion is such a powerful form of self-expression. This look makes me feel confident and ready to take on the world. Sometimes all you need is the right outfit to boost your mood and make you feel like the best version of yourself. Style isn\'t about following trends; it\'s about wearing what makes you feel amazing.',
  'Late night studio session 🎵 New music coming soon! The creative process is both challenging and rewarding. There\'s something special about working on music when the world is quiet, when inspiration flows freely. This track has been a labor of love, and I can\'t wait to share it with everyone. Music has the power to connect people in ways words cannot.',
  'Working on a new piece 🎨 Art is therapy. Every brushstroke is a form of meditation, a way to process emotions and express what words cannot capture. This piece has been evolving over weeks, and I\'m finally seeing it come together. Art allows me to explore different perspectives and create something that resonates with others on a deeper level.',
  'My furry friend says hello! 🐕 Pets bring so much joy and unconditional love into our lives. This little one has been my constant companion through everything, and I\'m so grateful for their presence. They remind me to find joy in the simple things, to be present in the moment, and to love without conditions. Animals truly are a gift to humanity.',
  'Game day! Let\'s go! ⚽ The energy in the stadium is electric, and there\'s nothing quite like the excitement of live sports. The passion, the teamwork, the dedication - it all comes together in these moments. Whether you\'re playing or watching, sports have a way of bringing people together and creating unforgettable experiences.',
  'Homemade cookies fresh out of the oven 🍪 Baking is one of my favorite ways to unwind and show love to others. The smell of fresh cookies filling the house, the satisfaction of creating something from scratch, and the joy of sharing with friends and family - these are the moments that make life sweet. There\'s something magical about turning simple ingredients into something delicious.',
  'Living my best life! ✨ Life is too short to wait for the perfect moment. I\'ve learned to embrace every experience, both good and challenging, because they all contribute to who I am. This journey has taught me to be grateful, to stay present, and to find beauty in everyday moments. Here\'s to living authentically and making the most of every day.',
  'Beach vibes 🏖️ The sound of waves, the warmth of the sun, and the feeling of sand between your toes - there\'s nothing quite like a day at the beach. It\'s the perfect place to disconnect, recharge, and appreciate the simple pleasures in life. The ocean has a way of putting everything into perspective and reminding us of how vast and beautiful the world is.',
  'Coffee and good vibes ☕ There\'s something ritualistic and comforting about that first cup of coffee in the morning. It\'s not just about the caffeine; it\'s about taking a moment for yourself, preparing for the day ahead, and finding peace in the simple act of sipping something warm. Coffee shops have become my second home, places where creativity flows and connections are made.',
  'Exploring new places 🌍 Travel has opened my eyes to so many different cultures, perspectives, and ways of life. Every new destination teaches me something about the world and about myself. The best part of traveling isn\'t just seeing new places, but meeting new people, trying new foods, and stepping outside your comfort zone. The world is full of incredible experiences waiting to be discovered.',
  'Fashion inspiration 👠 Style is personal, and I love experimenting with different looks that reflect my mood and personality. Fashion allows me to tell a story without saying a word, to express creativity, and to feel confident in my own skin. Whether it\'s a bold statement piece or a classic ensemble, what you wear can transform how you feel and how others perceive you.',
  'Music is life 🎶 Music has the power to transport you to different times and places, to evoke emotions, and to bring people together. Whether I\'m listening to my favorite artists or creating my own, music is always there as a soundtrack to my life. It\'s amazing how a single song can bring back memories, change your mood, or inspire you to do something great.',
  'Artistic expression 🖼️ Art is a universal language that transcends boundaries and connects people across cultures. Every piece I create is a reflection of my experiences, emotions, and perspective on the world. The creative process is both challenging and liberating, allowing me to explore ideas and express what words cannot capture. Art has the power to inspire, provoke thought, and create meaningful connections.',
  'Nature\'s beauty 🌿 Spending time in nature is essential for my well-being. It reminds me of the simple beauty that exists all around us, often unnoticed in our busy lives. The intricate patterns, the vibrant colors, the peaceful sounds - nature is the greatest artist of all. Taking time to appreciate the natural world helps me stay grounded and grateful for the planet we call home.',
  'Just landed in this beautiful place! The architecture here is incredible 🏛️ Every building tells a story, every street has history, and every corner reveals something new. Traveling to places with rich architectural heritage is like stepping back in time while experiencing the present. The craftsmanship, the attention to detail, and the cultural significance of these structures never fail to amaze me.',
  'Food adventures continue! This local dish is a must-try 🍜 Food is one of the best ways to experience a culture. Every bite tells a story about the people, the history, and the traditions of a place. Trying local cuisine is always an adventure, and I love discovering new flavors and ingredients. This dish was recommended by a local, and it did not disappoint - authentic, flavorful, and made with love.',
  'Sunrise views that make early mornings worth it 🌄 Waking up before dawn to catch the sunrise is one of my favorite rituals. There\'s something magical about watching the world wake up, seeing the sky transform with colors, and feeling the peace that comes with the start of a new day. These moments remind me that every day is a fresh start, full of possibilities and new beginnings.',
  'Street art that tells a story 🎨 Urban art transforms ordinary spaces into galleries, bringing color and creativity to city streets. Every mural, every graffiti piece, every installation has a message and a story behind it. Street art is accessible to everyone, breaking down the barriers of traditional art spaces and making creativity part of everyday life. It\'s amazing how art can turn a simple wall into something thought-provoking and beautiful.',
  'Local markets are the heart of every city 🛍️ Markets are where you truly experience the pulse of a place. The vibrant colors, the sounds of vendors calling out, the smells of fresh produce and street food, the energy of people going about their daily lives - markets are alive with culture and community. Shopping at local markets supports small businesses and gives you a genuine taste of local life.',
  'Mountain peaks and fresh air 🏔️ Hiking to higher elevations always puts things into perspective. The physical challenge, the breathtaking views, the sense of accomplishment - there\'s nothing quite like reaching a summit. Mountains remind us of our own strength and resilience, and the views from the top make every step of the journey worthwhile. Nature\'s grandeur is humbling and inspiring.',
  'Cultural experiences that stay with you forever 🎭 Immersing yourself in different cultures is one of the most enriching experiences life has to offer. From traditional performances to local customs, every cultural experience teaches you something new about the world and about yourself. These moments of connection and understanding are what make travel so transformative and meaningful.',
  'Hidden gems discovered today 💎 Sometimes the best experiences come from getting lost and discovering places that aren\'t in guidebooks. These hidden gems often become the most memorable parts of any trip. Whether it\'s a small cafe, a quiet park, or a local shop, these discoveries remind us that adventure and beauty can be found anywhere if we\'re open to exploring.',
  'Travel teaches you more than any book 📚 Every journey is a lesson in geography, history, culture, and humanity. Travel challenges your assumptions, broadens your perspective, and teaches you to adapt and appreciate different ways of life. The experiences, the people you meet, the challenges you overcome - all of it contributes to your growth and understanding of the world.',
]

export const HASHTAGS = [
  '#Travel #Wanderlust #Adventure',
  '#Foodie #FoodLover #Delicious',
  '#Fitness #Workout #Healthy',
  '#Photography #Nature #Beautiful',
  '#Travel #Adventure #Explore',
  '#Tech #Gadgets #Innovation',
  '#Fashion #Style #OOTD',
  '#Music #Vibes #NewMusic',
  '#Art #Creative #Artist',
  '#Pets #DogLover #Cute',
  '#Sports #GameDay #Team',
  '#Food #Baking #Homemade',
  '#Lifestyle #Life #Happy',
  '#Beach #Vacation #Relax',
  '#Coffee #Morning #Vibes',
  '#Travel #Explore #World',
  '#Fashion #Style #Trendy',
  '#Music #Life #Vibes',
  '#Art #Creative #Expression',
  '#Nature #Beautiful #Outdoors',
  '#Architecture #Travel #Explore',
  '#Food #Travel #Local',
  '#Sunrise #Nature #Beautiful',
  '#Art #StreetArt #Creative',
  '#Travel #Markets #Local',
  '#Mountains #Nature #Adventure',
  '#Culture #Travel #Experience',
  '#Travel #HiddenGems #Explore',
  '#Travel #Learning #Adventure',
]

export const TRENDING_CAPTIONS = [
  'Amazing recipe you must try! 🍝',
  'Beautiful sunset vibes 🌅',
  'New workout routine 💪',
  'Latest tech review 🔥',
  'Chill music session 🎵',
  'Art in progress 🎨',
  'Cute pet moments 🐕',
  'Game highlights ⚽',
  'Daily lifestyle tips ✨',
  'Nature photography 📸',
  'Fashion trends 👗',
  'Funny moments 😂',
  'Dance performance 💃',
  'Travel adventures 🌍',
  'Food inspiration 🍕',
  'Fitness motivation 💪',
  'Tech unboxing 📱',
  'Music vibes 🎶',
  'Art showcase 🖼️',
  'Pet antics 🐾',
]

// Special ad captions
export const AD_CAPTIONS = {
  'Pee Safe': `We're back with Hygiene questions Part 2! MDI Gurgaon students got candid about their hygiene habits, road trip stories, and everything in between. Because when hygiene meets honesty, the conversations get real (and hilarious). We had such an amazing time connecting with students and discussing important topics that matter. These conversations are crucial for raising awareness and breaking taboos. Thank you to everyone who participated and shared their stories. Together, we can make hygiene a priority and create positive change. #HygieneKiAadat #PeeSafe #MDIGurgaon #CampusTalks #HygieneAwareness #CollegeReel #StayHygienic #RoadTripHacks #CleanHabits #PeeSafeOnCampus`,
  'Explurger': `Discover India's Unique Diwali Rituals! 🕯️ Varanasi's Dev Diwali | West Bengal's Kali Puja | Goa's Narkasur Vadh | Amritsar's Bandi Chhor Divas | Tamil Nadu's Karthigai Deepam 🪔 and many more.... Every tradition is a story. Every light is a celebration. India's diversity shines brightest during festivals, where each region has its own unique way of celebrating. From the ghats of Varanasi to the beaches of Goa, from the temples of Tamil Nadu to the Golden Temple in Amritsar - every celebration tells a different story. These traditions have been passed down through generations, each one carrying deep cultural significance and meaning. The beauty of India lies in this incredible diversity, where festivals bring communities together while honoring their unique heritage. 💛 Plan your festive journey with Explurger today and experience the magic of India's celebrations! #Explurger #Diwali2025 #UniqueDiwali #FestivalOfLights #TravelWithExplurger #IncredibleIndia #CulturalHeritage #FestivalVibes`,
}

