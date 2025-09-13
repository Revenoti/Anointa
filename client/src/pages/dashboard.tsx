import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { TrackCard } from '@/components/track-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrackWithDetails } from '@shared/schema';
import { apiCall } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { Search, Filter, Music, Heart, ListMusic } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function Dashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [tracks, setTracks] = useState<TrackWithDetails[]>([]);
  const [filteredTracks, setFilteredTracks] = useState<TrackWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState('all');

  useEffect(() => {
    if (!user) {
      setLocation('/auth');
      return;
    }

    const fetchTracks = async () => {
      try {
        const tracksData = await apiCall('/api/tracks');
        setTracks(tracksData);
        setFilteredTracks(tracksData);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load tracks. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchTracks();
  }, [user, setLocation, toast]);

  useEffect(() => {
    let filtered = tracks;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(track =>
        track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.album?.title?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply genre filter
    if (genreFilter !== 'all') {
      filtered = filtered.filter(track => track.genre === genreFilter);
    }

    setFilteredTracks(filtered);
  }, [tracks, searchQuery, genreFilter]);

  const handleFavoriteToggle = (trackId: string, isFavorite: boolean) => {
    setTracks(prevTracks =>
      prevTracks.map(track =>
        track.id === trackId ? { ...track, isFavorite } : track
      )
    );
    setFilteredTracks(prevTracks =>
      prevTracks.map(track =>
        track.id === trackId ? { ...track, isFavorite } : track
      )
    );
  };

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-playfair font-bold text-foreground mb-2">
          Music Library
        </h1>
        <p className="text-muted-foreground">
          Discover and stream unlimited gospel music
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Link href="/favorites">
          <Button
            variant="outline"
            className="w-full justify-start h-20 text-left"
            data-testid="favorites-quick-action"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-red-100 dark:bg-red-900 p-3 rounded-lg">
                <Heart className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold">Your Favorites</h3>
                <p className="text-sm text-muted-foreground">Liked tracks</p>
              </div>
            </div>
          </Button>
        </Link>

        <Link href="/playlists">
          <Button
            variant="outline"
            className="w-full justify-start h-20 text-left"
            data-testid="playlists-quick-action"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <ListMusic className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Your Playlists</h3>
                <p className="text-sm text-muted-foreground">Custom collections</p>
              </div>
            </div>
          </Button>
        </Link>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-4">
            <div className="bg-secondary/10 p-3 rounded-lg">
              <Music className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h3 className="font-semibold">{tracks.length} Tracks</h3>
              <p className="text-sm text-muted-foreground">Available to stream</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tracks, artists, or albums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="search-input"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={genreFilter} onValueChange={setGenreFilter}>
            <SelectTrigger className="w-48" data-testid="genre-filter">
              <SelectValue placeholder="Filter by genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genres</SelectItem>
              <SelectItem value="traditional">Traditional</SelectItem>
              <SelectItem value="contemporary">Contemporary</SelectItem>
              <SelectItem value="praise">Praise</SelectItem>
              <SelectItem value="worship">Worship</SelectItem>
              <SelectItem value="southern">Southern</SelectItem>
              <SelectItem value="urban">Urban</SelectItem>
              <SelectItem value="choir">Choir</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tracks Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-6 animate-pulse">
              <div className="w-full h-48 bg-muted rounded-lg mb-4"></div>
              <div className="h-4 bg-muted rounded mb-2"></div>
              <div className="h-3 bg-muted rounded mb-2 w-3/4"></div>
              <div className="h-3 bg-muted rounded mb-4 w-1/2"></div>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-muted rounded-full"></div>
                <div className="h-3 bg-muted rounded w-8"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredTracks.length === 0 ? (
        <div className="text-center py-12">
          <Music className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {searchQuery || genreFilter !== 'all' ? 'No tracks found' : 'No tracks available'}
          </h3>
          <p className="text-muted-foreground">
            {searchQuery || genreFilter !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Check back later for new music'}
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredTracks.length} of {tracks.length} tracks
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTracks.map((track) => (
              <TrackCard
                key={track.id}
                track={track}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
