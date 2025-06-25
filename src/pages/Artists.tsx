
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import ArtistCard from '../components/ArtistCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { mockArtists, locations, priceRanges, artistCategories } from '../data/mockData';
import { useToast } from '../hooks/use-toast';

const Artists = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter artists based on search criteria
  const filteredArtists = useMemo(() => {
    return mockArtists.filter(artist => {
      const matchesSearch = artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           artist.bio.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = !selectedCategory || selectedCategory === 'all' ||
                             artist.categories.some(cat => cat.toLowerCase().includes(selectedCategory.toLowerCase()));
      
      const matchesLocation = !selectedLocation || selectedLocation === 'all' || artist.location === selectedLocation;
      
      const matchesPriceRange = !selectedPriceRange || selectedPriceRange === 'all' || artist.priceRange === selectedPriceRange;

      return matchesSearch && matchesCategory && matchesLocation && matchesPriceRange;
    });
  }, [searchTerm, selectedCategory, selectedLocation, selectedPriceRange]);

  const handleAskQuote = (artistId: string) => {
    const artist = mockArtists.find(a => a.id === artistId);
    toast({
      title: "Quote Request Sent!",
      description: `Your request has been sent to ${artist?.name}. They will contact you soon.`,
    });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedLocation('');
    setSelectedPriceRange('');
    setSearchParams({});
  };

  const activeFiltersCount = [selectedCategory, selectedLocation, selectedPriceRange].filter(filter => filter && filter !== 'all').length;

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* 3D Header */}
          <div className="mb-8 text-center transform hover:scale-105 transition-transform duration-300">
            <div className="relative">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4 transform perspective-1000">
                Browse Artists
              </h1>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-70 animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full opacity-50 animate-bounce"></div>
            </div>
            <p className="text-xl text-gray-600">
              Discover and book talented performers for your next event
            </p>
          </div>

          {/* 3D Search and Filters Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border-0 p-6 mb-8 transform hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Search */}
              <div className="md:col-span-2">
                <Input
                  placeholder="Search artists or specialties..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full shadow-lg focus:shadow-xl transition-shadow duration-200 border-2 focus:border-purple-300"
                />
              </div>

              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="shadow-lg focus:shadow-xl transition-shadow duration-200 border-2">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  <SelectItem value="all">All Categories</SelectItem>
                  {artistCategories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* View Mode Toggle */}
              <div className="flex space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="flex-1 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Grid
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="flex-1 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  List
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Location Filter */}
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="shadow-lg focus:shadow-xl transition-shadow duration-200 border-2">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map(location => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Price Range Filter */}
              <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
                <SelectTrigger className="shadow-lg focus:shadow-xl transition-shadow duration-200 border-2">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  <SelectItem value="all">All Prices</SelectItem>
                  {priceRanges.map(range => (
                    <SelectItem key={range} value={range}>
                      {range}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <Button 
                  variant="outline" 
                  onClick={clearFilters} 
                  className="w-full shadow-lg hover:shadow-xl transition-all duration-200 border-2 hover:border-red-300"
                >
                  Clear Filters ({activeFiltersCount})
                </Button>
              )}
            </div>
          </div>

          {/* Active Filters with 3D effect */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-3 mb-6">
              {selectedCategory && selectedCategory !== 'all' && (
                <Badge variant="secondary" className="px-4 py-2 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  Category: {artistCategories.find(c => c.id === selectedCategory)?.name}
                  <button 
                    onClick={() => setSelectedCategory('')}
                    className="ml-2 text-gray-500 hover:text-gray-700 font-bold"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedLocation && selectedLocation !== 'all' && (
                <Badge variant="secondary" className="px-4 py-2 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  Location: {selectedLocation}
                  <button 
                    onClick={() => setSelectedLocation('')}
                    className="ml-2 text-gray-500 hover:text-gray-700 font-bold"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedPriceRange && selectedPriceRange !== 'all' && (
                <Badge variant="secondary" className="px-4 py-2 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  Price: {selectedPriceRange}
                  <button 
                    onClick={() => setSelectedPriceRange('')}
                    className="ml-2 text-gray-500 hover:text-gray-700 font-bold"
                  >
                    ×
                  </button>
                </Badge>
              )}
            </div>
          )}

          {/* Results Header with 3D styling */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-gray-600 font-semibold text-lg">
              {filteredArtists.length} {filteredArtists.length === 1 ? 'artist' : 'artists'} found
            </div>
          </div>

          {/* Artists Grid/List with enhanced 3D effects */}
          {filteredArtists.length > 0 ? (
            <div className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredArtists.map((artist) => (
                <div 
                  key={artist.id}
                  className="transform hover:scale-105 hover:rotate-1 transition-all duration-300"
                >
                  <ArtistCard 
                    artist={artist} 
                    onAskQuote={handleAskQuote}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white/60 backdrop-blur-sm rounded-2xl shadow-2xl border-0 transform hover:scale-105 transition-transform duration-300">
              <div className="text-gray-400 text-8xl mb-6 animate-bounce">🎭</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No artists found</h3>
              <p className="text-gray-600 mb-6 text-lg">
                Try adjusting your search criteria or filters
              </p>
              <Button 
                onClick={clearFilters} 
                variant="outline"
                className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Artists;
