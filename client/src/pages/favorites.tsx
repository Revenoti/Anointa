import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { TrackCard } from '@/components/track-card';
import { Button } from '@/components/ui/button';
import { TrackWithDetails } from '@shared/schema';
import { apiCall } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { Heart, Music } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function Favorites() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [favorites, setFavorites] = useState<TrackWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLocation('/auth');
      return;
    }

    const fetchFavorites = async () => {
      try {
        const favoritesData = await apiCall('/api/favorites');
        setFavorites(favoritesData);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load your favorites. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchFavorites();
  }, [user, setLocation, toast]);

  const handleFavoriteToggle = (trackId: string, isFavorite: boolean) => {
    if (!isFavorite) {
      // Remove from favorites list
      setFavorites(prevFavorites => 
        prevFavorites.filter(track => track.id !== trackId)
      );
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <Heart className="h-8 w-8 text-red-500" />
          <h1 className="text-3xl font-playfair font-bold text-foreground">
            Your Favorites
          </h1>
        </div>
        <p className="text-muted-foreground">
          {favorites.length === 0 
            ? "You haven't added any favorites yet"
            : `${favorites.length} favorite track${favorites.length === 1 ? '' : 's'}`
          }
        </p>
      </div>

      {/* Content */}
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
      ) : favorites.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-foreground mb-3">
            No favorites yet
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Start exploring our gospel music library and heart the tracks you love to build your personal collection.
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
          {favorites.map((track) => (
            <TrackCard
              key={track.id}
              track={{ ...track, isFavorite: true }}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
