import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { TrackCard } from '@/components/track-card';
import { AuthModal } from '@/components/auth-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TrackWithDetails } from '@shared/schema';
import { apiCall } from '@/lib/supabase';
import AnointaLogo from '@assets/anointa-logo3_1757736495435.png';
import { 
  Play, 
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
  Settings
} from 'lucide-react';

export default function StreamingHome() {
  const { user } = useAuth();
  const [featuredTracks, setFeaturedTracks] = useState<TrackWithDetails[]>([]);
  const [trendingTracks, setTrendingTracks] = useState<TrackWithDetails[]>([]);
  const [latestTracks, setLatestTracks] = useState<TrackWithDetails[]>([]);
  const [artists, setArtists] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featured, latest] = await Promise.all([
          apiCall('/api/tracks/featured?limit=6'),
          apiCall('/api/tracks?limit=8')
        ]);
        
        setFeaturedTracks(featured);
        setTrendingTracks(featured.slice(0, 4)); // Use featured as trending for now
        setLatestTracks(latest);
        
        // Extract unique artists from tracks
        const uniqueArtists = Array.from(
          new Map(featured.map(track => [track.artist.id, track.artist])).values()
        ).slice(0, 7);
        setArtists(uniqueArtists);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAuthAction = () => {
    if (!user) {
      setAuthModalOpen(true);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Left Sidebar - Spotify Style */}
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
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-gray-800 text-white cursor-pointer" data-testid="nav-home">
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

            {user ? (
              <>
                <Link href="/dashboard">
                  <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-library">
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
              </>
            ) : (
              <>
                <div className="mt-6 p-4 bg-gray-900 rounded-lg">
                  <h3 className="font-semibold mb-2 text-white">Create your first playlist</h3>
                  <p className="text-sm text-gray-400 mb-3">It's easy, we'll help you</p>
                  <Button 
                    className="w-full bg-white text-black hover:bg-gray-200 font-semibold"
                    onClick={handleAuthAction}
                    data-testid="sidebar-create-playlist"
                  >
                    Create playlist
                  </Button>
                </div>

                <div className="mt-4 p-4 bg-gray-900 rounded-lg">
                  <h3 className="font-semibold mb-2 text-white">Let's find some gospel music</h3>
                  <p className="text-sm text-gray-400 mb-3">We'll keep you updated on new releases</p>
                  <Button 
                    className="w-full bg-white text-black hover:bg-gray-200 font-semibold"
                    onClick={handleAuthAction}
                    data-testid="sidebar-browse-music"
                  >
                    Browse music
                  </Button>
                </div>
              </>
            )}
          </nav>
        </div>

        {/* Bottom CTA for non-users */}
        {!user && (
          <div className="p-4 border-t border-gray-800">
            <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <img src={AnointaLogo} alt="Anointa" className="w-6 h-6 mr-2" />
                <h4 className="font-semibold text-black">Preview of Anointa</h4>
              </div>
              <p className="text-xs text-black/80 mb-3">Sign up to get unlimited songs and gospel music. No credit card needed.</p>
              <Button 
                className="w-full bg-black text-white hover:bg-gray-900 text-sm font-semibold"
                onClick={handleAuthAction}
                data-testid="sidebar-signup-free"
              >
                Sign up free
              </Button>
            </div>
          </div>
        )}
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
              
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="What do you want to play?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:bg-gray-700"
                  data-testid="search-input"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <Link href="/subscribe">
                    <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                      <Crown className="h-4 w-4 mr-2" />
                      Explore Premium
                    </Button>
                  </Link>
                  <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600" data-testid="user-menu">
                    <User className="h-4 w-4" />
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Button variant="ghost" size="sm" onClick={handleAuthAction} className="text-gray-300 hover:text-white">
                    Sign up
                  </Button>
                  <Button size="sm" onClick={handleAuthAction} className="bg-white text-black hover:bg-gray-200" data-testid="top-login-button">
                    Log in
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-8">
          {/* Good afternoon/Welcome section */}
          <div>
            <h1 className="text-3xl font-bold mb-6">
              {user ? `${getGreeting()}` : 'Welcome to Anointa'}
            </h1>
            
            {/* Quick access grid - similar to Spotify's recently played */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredTracks.slice(0, 6).map((track, index) => (
                <div 
                  key={track.id}
                  className="group bg-gray-800/50 hover:bg-gray-700/50 rounded-lg flex items-center overflow-hidden cursor-pointer transition-colors"
                  data-testid={`quick-access-track-${index}`}
                >
                  <img 
                    src={track.album?.coverUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=80&h=80&fit=crop'} 
                    alt={track.title}
                    className="w-16 h-16 object-cover"
                  />
                  <div className="flex-1 px-4 min-w-0">
                    <p className="font-medium truncate text-white">{track.title}</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity pr-4">
                    <PlayCircle className="h-8 w-8 text-green-500 hover:text-green-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Songs Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-6 w-6 text-green-500" />
                <h2 className="text-2xl font-bold">Trending songs</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" data-testid="trending-show-all">
                Show all
              </Button>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {trendingTracks.map((track) => (
                <div key={track.id} className="group cursor-pointer" data-testid={`trending-track-${track.id}`}>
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
          </div>

          {/* Popular Artists Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Popular artists</h2>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" data-testid="artists-show-all">
                Show all
              </Button>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {artists.map((artist) => (
                <div key={artist.id} className="group cursor-pointer text-center" data-testid={`artist-${artist.id}`}>
                  <div className="relative mb-3">
                    <img 
                      src={artist.imageUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'} 
                      alt={artist.name}
                      className="w-full aspect-square object-cover rounded-full shadow-lg group-hover:shadow-xl transition-shadow mx-auto"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-full transition-opacity flex items-center justify-center">
                      <PlayCircle className="h-10 w-10 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-green-400" />
                    </div>
                  </div>
                  <h3 className="font-medium text-sm truncate text-white">{artist.name}</h3>
                  <p className="text-xs text-gray-400">Artist</p>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Songs Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <Clock className="h-6 w-6 text-blue-500" />
                <h2 className="text-2xl font-bold">Latest Songs</h2>
              </div>
              <Link href={user ? "/dashboard" : "/auth"}>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" data-testid="latest-show-all">
                  Show all
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {latestTracks.slice(0, 4).map((track) => (
                <div key={track.id} className="group bg-gray-800/30 hover:bg-gray-800/50 rounded-lg p-4 cursor-pointer transition-colors" data-testid={`latest-track-${track.id}`}>
                  <div className="relative mb-4">
                    <img 
                      src={track.album?.coverUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop'} 
                      alt={track.title}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg transition-opacity flex items-center justify-center">
                      <PlayCircle className="h-12 w-12 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-green-400" />
                    </div>
                  </div>
                  <h3 className="font-medium truncate mb-1 text-white">{track.title}</h3>
                  <p className="text-sm text-gray-400 truncate mb-2">{track.artist.name}</p>
                  <p className="text-xs text-gray-500">{track.album?.title || 'Single'}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action for non-authenticated users */}
          {!user && (
            <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg p-8 text-center">
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-center mb-4">
                  <img src={AnointaLogo} alt="Anointa" className="w-12 h-12 mr-3" />
                  <h2 className="text-3xl font-bold text-black">Start your gospel journey</h2>
                </div>
                <p className="text-lg text-black/80 mb-6">
                  Sign up for free to listen to unlimited gospel music, create playlists, and discover new artists.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-black text-white hover:bg-gray-900 px-8 font-semibold"
                    onClick={handleAuthAction}
                    data-testid="cta-signup-button"
                  >
                    <Headphones className="h-5 w-5 mr-2" />
                    Sign up free
                  </Button>
                  <Link href="/subscribe">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-black text-black hover:bg-black hover:text-white px-8 font-semibold"
                    >
                      <Crown className="h-5 w-5 mr-2" />
                      Try Premium
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultTab="register"
      />
    </div>
  );
}