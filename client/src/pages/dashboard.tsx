import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { TrackCard } from '@/components/track-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrackWithDetails } from '@shared/schema';
import { apiCall } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import AnointaLogo from '@assets/anointa-logo3_1757736495435.png';
import { 
  Search, 
  Home, 
  Music, 
  Heart, 
  PlayCircle,
  Plus,
  Library,
  Clock,
  TrendingUp,
  User,
  Download,
  Headphones,
  Crown,
  ChevronLeft,
  ChevronRight,
  Settings,
  Filter,
  ListMusic
} from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function Dashboard() {
  const { user, logout } = useAuth();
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

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Left Sidebar - Same as Home */}
      <div className="w-64 bg-black border-r border-gray-800 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer group">
              <img 
                src={AnointaLogo} 
                alt="Anointa" 
                className="w-10 h-10 rounded-lg group-hover:scale-105 transition-transform"
              />
              <span className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                Anointa
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 p-4">
          <nav className="space-y-2">
            <Link href="/">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-home">
                <Home className="h-5 w-5" />
                <span className="font-medium">Home</span>
              </div>
            </Link>
            
            <div 
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors"
              onClick={() => setSearchQuery('')}
              data-testid="nav-search"
            >
              <Search className="h-5 w-5" />
              <span>Search</span>
            </div>

            <Link href="/dashboard">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-gray-800 text-white cursor-pointer" data-testid="nav-library">
                <Library className="h-5 w-5" />
                <span>Your Library</span>
              </div>
            </Link>
            
            <div className="mt-6 mb-4">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Your Music</span>
                <Plus className="h-4 w-4 text-gray-400 cursor-pointer hover:text-white" />
              </div>
            </div>
            
            <Link href="/favorites">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-favorites">
                <Heart className="h-5 w-5" />
                <span>Liked Songs</span>
              </div>
            </Link>
            
            <Link href="/playlists">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-playlists">
                <Music className="h-5 w-5" />
                <span>Playlists</span>
              </div>
            </Link>
          </nav>
        </div>

        {/* Bottom User Info */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <User className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.username}</p>
              <p className="text-xs text-gray-400">{user.planType} plan</p>
            </div>
          </div>
          {user.planType === 'free' && (
            <Link href="/subscribe">
              <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700 text-black font-semibold">
                <Crown className="h-4 w-4 mr-2" />
                Upgrade
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-900 to-black">
        {/* Top Bar */}
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md z-10 p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search your library..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:bg-gray-700"
                  data-testid="search-input"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <Select value={genreFilter} onValueChange={setGenreFilter}>
                  <SelectTrigger className="w-40 bg-gray-800 border-gray-700 text-white" data-testid="genre-filter">
                    <SelectValue placeholder="Genre" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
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
            
            <div className="flex items-center space-x-4">
              <Link href="/settings">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout} className="text-gray-400 hover:text-white">
                Sign out
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-8">
          {/* Greeting */}
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {getGreeting()}, {user.username}
            </h1>
            <p className="text-gray-400">Your personal gospel music library</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/favorites">
              <div className="group bg-gray-800/50 hover:bg-gray-700/50 rounded-lg flex items-center p-4 cursor-pointer transition-colors" data-testid="favorites-quick-action">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center mr-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Liked Songs</h3>
                  <p className="text-sm text-gray-400">Your favorite tracks</p>
                </div>
              </div>
            </Link>

            <Link href="/playlists">
              <div className="group bg-gray-800/50 hover:bg-gray-700/50 rounded-lg flex items-center p-4 cursor-pointer transition-colors" data-testid="playlists-quick-action">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <ListMusic className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Your Playlists</h3>
                  <p className="text-sm text-gray-400">Custom collections</p>
                </div>
              </div>
            </Link>

            <div className="bg-gray-800/50 rounded-lg flex items-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4">
                <Music className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white">{tracks.length} Songs</h3>
                <p className="text-sm text-gray-400">In your library</p>
              </div>
            </div>
          </div>

          {/* Recently Played Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Your Library</h2>
              <div className="text-sm text-gray-400">
                {filteredTracks.length} of {tracks.length} songs
              </div>
            </div>
            
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div key={index} className="bg-gray-800/30 rounded-lg p-4 animate-pulse">
                    <div className="w-full aspect-square bg-gray-700 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-700 rounded mb-2"></div>
                    <div className="h-3 bg-gray-700 rounded mb-2 w-3/4"></div>
                  </div>
                ))}
              </div>
            ) : filteredTracks.length === 0 ? (
              <div className="text-center py-12">
                <Music className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  {searchQuery || genreFilter !== 'all' ? 'No tracks found' : 'Your library is empty'}
                </h3>
                <p className="text-gray-400 mb-4">
                  {searchQuery || genreFilter !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Start by exploring our featured tracks'}
                </p>
                <Link href="/">
                  <Button className="bg-green-600 hover:bg-green-700">
                    Browse Music
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {filteredTracks.map((track) => (
                  <div key={track.id} className="group cursor-pointer" data-testid={`library-track-${track.id}`}>
                    <div className="relative mb-3">
                      <img 
                        src={track.album?.coverUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop'} 
                        alt={track.title}
                        className="w-full aspect-square object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg transition-opacity flex items-center justify-center">
                        <PlayCircle className="h-12 w-12 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-green-400" />
                      </div>
                    </div>
                    <h3 className="font-medium text-sm truncate mb-1 text-white">{track.title}</h3>
                    <p className="text-xs text-gray-400 truncate">{track.artist.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}