import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { TrackCard } from '@/components/track-card';
import { PlaylistDialog } from '@/components/playlist-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Playlist, PlaylistWithTracks } from '@shared/schema';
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
  ListMusic,
  Trash2
} from 'lucide-react';
import { Link, useLocation, useParams } from 'wouter';

export default function Playlists() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const params = useParams();
  const playlistId = params.id;

  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [currentPlaylist, setCurrentPlaylist] = useState<PlaylistWithTracks | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      setLocation('/auth');
      return;
    }

    const fetchData = async () => {
      try {
        if (playlistId) {
          // Fetch specific playlist
          const playlistData = await apiCall(`/api/playlists/${playlistId}`);
          setCurrentPlaylist(playlistData);
        } else {
          // Fetch all playlists
          const playlistsData = await apiCall('/api/playlists');
          setPlaylists(playlistsData);
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load playlists. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user, setLocation, toast, playlistId]);

  const handleCreatePlaylist = async (name: string) => {
    try {
      const newPlaylist = await apiCall('/api/playlists', {
        method: 'POST',
        body: JSON.stringify({ name }),
      });

      setPlaylists(prev => [...prev, newPlaylist]);
      setIsDialogOpen(false);
      
      toast({
        title: "Playlist created",
        description: `"${name}" has been created successfully.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create playlist. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDeletePlaylist = async (playlist: Playlist) => {
    if (!confirm(`Are you sure you want to delete "${playlist.name}"?`)) {
      return;
    }

    try {
      await apiCall(`/api/playlists/${playlist.id}`, {
        method: 'DELETE',
      });

      setPlaylists(prev => prev.filter(p => p.id !== playlist.id));
      
      toast({
        title: "Playlist deleted",
        description: `"${playlist.name}" has been deleted.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete playlist. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return null;
  }

  // Show specific playlist view
  if (playlistId && currentPlaylist) {
    return (
      <div className="flex h-screen bg-black text-white overflow-hidden">
        {/* Left Sidebar - Same as other pages */}
        <div className="w-64 bg-black border-r border-gray-800 flex flex-col">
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

          <div className="flex-1 p-4">
            <nav className="space-y-2">
              <Link href="/">
                <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-home">
                  <Home className="h-5 w-5" />
                  <span className="font-medium">Home</span>
                </div>
              </Link>
              
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-search">
                <Search className="h-5 w-5" />
                <span>Search</span>
              </div>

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
                <div className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-gray-800 text-white cursor-pointer" data-testid="nav-playlists">
                  <Music className="h-5 w-5" />
                  <span>Playlists</span>
                </div>
              </Link>
            </nav>
          </div>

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

        {/* Main Content - Specific Playlist */}
        <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-900 to-black">
          <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md z-10 p-4 border-b border-gray-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/playlists">
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" data-testid="back-to-playlists">
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Back to Playlists
                  </Button>
                </Link>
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

          <div className="p-6">
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <ListMusic className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">{currentPlaylist.name}</h1>
                  <p className="text-gray-400">
                    {currentPlaylist.tracks.length} song{currentPlaylist.tracks.length === 1 ? '' : 's'} • {user.username}
                  </p>
                </div>
              </div>
              
              {currentPlaylist.tracks.length > 0 && (
                <div className="flex items-center space-x-4 mt-6">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 font-semibold rounded-full">
                    <PlayCircle className="h-5 w-5 mr-2" />
                    Play
                  </Button>
                </div>
              )}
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
            ) : currentPlaylist.tracks.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Music className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">This playlist is empty</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Add some tracks from your library to get started.
                </p>
                <Link href="/dashboard">
                  <Button size="lg" className="bg-white text-black hover:bg-gray-200 px-8 font-semibold rounded-full" data-testid="browse-music-button">
                    Browse Music
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {currentPlaylist.tracks.map((track) => (
                  <div key={track.id} className="group cursor-pointer">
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
    );
  }

  // Show playlists overview
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Left Sidebar - Same as other pages */}
      <div className="w-64 bg-black border-r border-gray-800 flex flex-col">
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

        <div className="flex-1 p-4">
          <nav className="space-y-2">
            <Link href="/">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-home">
                <Home className="h-5 w-5" />
                <span className="font-medium">Home</span>
              </div>
            </Link>
            
            <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-search">
              <Search className="h-5 w-5" />
              <span>Search</span>
            </div>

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
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-gray-800 text-white cursor-pointer" data-testid="nav-playlists">
                <Music className="h-5 w-5" />
                <span>Playlists</span>
              </div>
            </Link>
          </nav>
        </div>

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

      {/* Main Content - Playlists Overview */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-900 to-black">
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
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setIsDialogOpen(true)} 
                className="bg-white text-black hover:bg-gray-200 font-semibold"
                data-testid="create-playlist-button"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Playlist
              </Button>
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

        <div className="p-6">
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <ListMusic className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Your Playlists</h1>
                <p className="text-gray-400">
                  {playlists.length === 0 
                    ? "Create your first playlist"
                    : `${playlists.length} playlist${playlists.length === 1 ? '' : 's'}`
                  }
                </p>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-gray-800/30 rounded-lg p-6 animate-pulse">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-700 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-700 rounded mb-2"></div>
                      <div className="h-3 bg-gray-700 rounded w-24"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : playlists.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <ListMusic className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Create your first playlist</h3>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Organize your favorite gospel tracks into custom collections.
              </p>
              <Button 
                onClick={() => setIsDialogOpen(true)} 
                size="lg"
                className="bg-white text-black hover:bg-gray-200 px-8 font-semibold rounded-full"
                data-testid="create-first-playlist-button"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Playlist
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {playlists.map((playlist) => (
                <div key={playlist.id} className="group bg-gray-800/30 hover:bg-gray-700/30 rounded-lg p-4 cursor-pointer transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <ListMusic className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/playlists/${playlist.id}`}>
                        <h3 className="font-semibold text-white truncate hover:text-purple-400 transition-colors">
                          {playlist.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-400">
                        {playlist.createdAt ? new Date(playlist.createdAt).toLocaleDateString() : 'Recently created'}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeletePlaylist(playlist)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300"
                      data-testid={`delete-playlist-${playlist.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <PlaylistDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onCreatePlaylist={handleCreatePlaylist}
      />
    </div>
  );
}