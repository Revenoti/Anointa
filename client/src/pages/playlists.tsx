import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { TrackCard } from '@/components/track-card';
import { PlaylistDialog } from '@/components/playlist-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Playlist, PlaylistWithTracks } from '@shared/schema';
import { apiCall } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { ListMusic, Plus, Music, Trash2 } from 'lucide-react';
import { Link, useLocation, useParams } from 'wouter';

export default function Playlists() {
  const { user } = useAuth();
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Playlist Header */}
        <div className="mb-8">
          <Link href="/playlists">
            <Button variant="ghost" className="mb-4" data-testid="back-to-playlists">
              ← Back to Playlists
            </Button>
          </Link>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-primary/10 p-4 rounded-lg">
              <ListMusic className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-playfair font-bold text-foreground">
                {currentPlaylist.name}
              </h1>
              <p className="text-muted-foreground">
                {currentPlaylist.tracks.length} track{currentPlaylist.tracks.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>
        </div>

        {/* Tracks */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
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
        ) : currentPlaylist.tracks.length === 0 ? (
          <div className="text-center py-12">
            <Music className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Empty playlist
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              This playlist is empty. Add some tracks from the music library to get started.
            </p>
            <Link href="/dashboard">
              <Button data-testid="browse-music-button">
                <Music className="h-4 w-4 mr-2" />
                Browse Music
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentPlaylist.tracks.map((track) => (
              <TrackCard key={track.id} track={track} />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Show playlists overview
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <ListMusic className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-playfair font-bold text-foreground">
              Your Playlists
            </h1>
          </div>
          <p className="text-muted-foreground">
            {playlists.length === 0 
              ? "Create your first playlist"
              : `${playlists.length} playlist${playlists.length === 1 ? '' : 's'}`
            }
          </p>
        </div>
        
        <Button onClick={() => setIsDialogOpen(true)} data-testid="create-playlist-button">
          <Plus className="h-4 w-4 mr-2" />
          Create Playlist
        </Button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="animate-pulse">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-muted rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-3 bg-muted rounded w-24"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : playlists.length === 0 ? (
        <div className="text-center py-12">
          <ListMusic className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-foreground mb-3">
            No playlists yet
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Create your first playlist to organize your favorite gospel tracks into custom collections.
          </p>
          <Button onClick={() => setIsDialogOpen(true)} data-testid="create-first-playlist-button">
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Playlist
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playlists.map((playlist) => (
            <Card key={playlist.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 p-4 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <ListMusic className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/playlists/${playlist.id}`}>
                      <h3 className="font-semibold text-foreground truncate hover:text-primary transition-colors">
                        {playlist.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {playlist.createdAt ? new Date(playlist.createdAt).toLocaleDateString() : 'Recently created'}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeletePlaylist(playlist)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    data-testid={`delete-playlist-${playlist.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <PlaylistDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onCreatePlaylist={handleCreatePlaylist}
      />
    </div>
  );
}
