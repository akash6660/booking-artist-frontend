
// Mock data for the Artistly platform

export interface Artist {
  id: string;
  name: string;
  category: string;
  categories: string[];
  bio: string;
  location: string;
  priceRange: string;
  languages: string[];
  image: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  availability: 'available' | 'busy' | 'booked';
}

export interface ArtistCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  count: number;
}

export const artistCategories: ArtistCategory[] = [
  {
    id: 'singers',
    name: 'Singers',
    description: 'Vocal performers across all genres',
    icon: '🎤',
    color: 'from-pink-500 to-rose-500',
    count: 234
  },
  {
    id: 'dancers',
    name: 'Dancers',
    description: 'Professional dancers and choreographers',
    icon: '💃',
    color: 'from-purple-500 to-indigo-500',
    count: 189
  },
  {
    id: 'speakers',
    name: 'Speakers',
    description: 'Motivational and keynote speakers',
    icon: '🎙️',
    color: 'from-blue-500 to-cyan-500',
    count: 156
  },
  {
    id: 'djs',
    name: 'DJs',
    description: 'Music mixers and event DJs',
    icon: '🎧',
    color: 'from-green-500 to-emerald-500',
    count: 198
  },
  {
    id: 'bands',
    name: 'Bands',
    description: 'Musical groups and orchestras',
    icon: '🎸',
    color: 'from-orange-500 to-red-500',
    count: 145
  },
  {
    id: 'comedians',
    name: 'Comedians',
    description: 'Stand-up and entertainment comedians',
    icon: '😂',
    color: 'from-yellow-500 to-orange-500',
    count: 87
  }
];

export const mockArtists: Artist[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    category: 'Singer',
    categories: ['Singer', 'Songwriter'],
    bio: 'Award-winning vocalist with 10+ years of experience in jazz and contemporary music.',
    location: 'New York, NY',
    priceRange: '$500-1000',
    languages: ['English', 'Spanish'],
    image: 'https://images.unsplash.com/photo-1494790108755-2616c6b6dd98?w=400&h=400&fit=crop&crop=face',
    rating: 4.9,
    reviewCount: 127,
    verified: true,
    availability: 'available'
  },
  {
    id: '2',
    name: 'Michael Chen',
    category: 'DJ',
    categories: ['DJ', 'Music Producer'],
    bio: 'Electronic music specialist with experience in corporate events and nightclub performances.',
    location: 'Los Angeles, CA',
    priceRange: '$300-800',
    languages: ['English', 'Mandarin'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    rating: 4.7,
    reviewCount: 89,
    verified: true,
    availability: 'available'
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    category: 'Dancer',
    categories: ['Dancer', 'Choreographer'],
    bio: 'Professional dancer specializing in Latin dance styles and contemporary choreography.',
    location: 'Miami, FL',
    priceRange: '$400-900',
    languages: ['English', 'Spanish', 'Portuguese'],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
    rating: 4.8,
    reviewCount: 156,
    verified: true,
    availability: 'busy'
  },
  {
    id: '4',
    name: 'David Thompson',
    category: 'Speaker',
    categories: ['Motivational Speaker', 'Business Coach'],
    bio: 'Keynote speaker and business consultant with expertise in leadership and team building.',
    location: 'Chicago, IL',
    priceRange: '$1000-2500',
    languages: ['English'],
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    rating: 4.9,
    reviewCount: 234,
    verified: true,
    availability: 'available'
  },
  {
    id: '5',
    name: 'Jazz Collective',
    category: 'Band',
    categories: ['Band', 'Jazz Ensemble'],
    bio: 'Five-piece jazz ensemble perfect for corporate events, weddings, and private parties.',
    location: 'San Francisco, CA',
    priceRange: '$800-2000',
    languages: ['English'],
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    rating: 4.6,
    reviewCount: 98,
    verified: true,
    availability: 'available'
  },
  {
    id: '6',
    name: 'Comedy Central Steve',
    category: 'Comedian',
    categories: ['Stand-up Comedian', 'MC'],
    bio: 'Professional comedian with TV appearances and corporate entertainment experience.',
    location: 'Las Vegas, NV',
    priceRange: '$600-1500',
    languages: ['English'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
    rating: 4.5,
    reviewCount: 67,
    verified: false,
    availability: 'available'
  }
];

export const locations = [
  'New York, NY',
  'Los Angeles, CA',
  'Chicago, IL',
  'Miami, FL',
  'San Francisco, CA',
  'Las Vegas, NV',
  'Austin, TX',
  'Nashville, TN',
  'Atlanta, GA',
  'Boston, MA'
];

export const priceRanges = [
  'Under $300',
  '$300-500',
  '$500-1000',
  '$1000-2000',
  '$2000-5000',
  'Over $5000'
];

export const languages = [
  'English',
  'Spanish',
  'French',
  'German',
  'Italian',
  'Portuguese',
  'Mandarin',
  'Japanese',
  'Korean',
  'Hindi'
];
