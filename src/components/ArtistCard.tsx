
import { Artist } from '../data/mockData';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ArtistCardProps {
  artist: Artist;
  onAskQuote?: (artistId: string) => void;
}

const ArtistCard = ({ artist, onAskQuote }: ArtistCardProps) => {
  const handleAskQuote = () => {
    if (onAskQuote) {
      onAskQuote(artist.id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden card-hover">
      {/* Artist Image */}
      <div className="relative">
        <img 
          src={artist.image} 
          alt={artist.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          {artist.verified && (
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
              ✓ Verified
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <Badge 
            variant={artist.availability === 'available' ? 'default' : 'secondary'}
            className={
              artist.availability === 'available' 
                ? 'bg-green-500 hover:bg-green-500 text-white' 
                : 'bg-gray-500 hover:bg-gray-500 text-white'
            }
          >
            {artist.availability === 'available' ? 'Available' : 'Busy'}
          </Badge>
        </div>
      </div>

      {/* Artist Info */}
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{artist.name}</h3>
          <div className="flex items-center space-x-1">
            <span className="text-yellow-400">★</span>
            <span className="text-sm text-gray-600">{artist.rating}</span>
            <span className="text-sm text-gray-400">({artist.reviewCount})</span>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-artistly-purple border-artistly-purple">
              {artist.category}
            </Badge>
          </div>
          
          <p className="text-sm text-gray-600 line-clamp-2">{artist.bio}</p>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>📍 {artist.location}</span>
            <span className="font-medium text-artistly-purple">{artist.priceRange}</span>
          </div>
          
          <div className="flex flex-wrap gap-1">
            {artist.languages.slice(0, 2).map((lang) => (
              <Badge key={lang} variant="secondary" className="text-xs">
                {lang}
              </Badge>
            ))}
            {artist.languages.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{artist.languages.length - 2}
              </Badge>
            )}
          </div>
        </div>

        <Button 
          onClick={handleAskQuote}
          className="w-full btn-primary"
          disabled={artist.availability !== 'available'}
        >
          {artist.availability === 'available' ? 'Ask for Quote' : 'Currently Unavailable'}
        </Button>
      </div>
    </div>
  );
};

export default ArtistCard;
