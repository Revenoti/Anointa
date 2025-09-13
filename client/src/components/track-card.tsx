import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useAudio } from '@/hooks/use-audio';
import { Button } from '@/components/ui/button';
import { TrackWithDetails } from '@shared/schema';
import { Play, Pause, Heart, Download, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiCall } from '@/lib/supabase';

interface TrackCardProps {
  track: TrackWithDetails;
  showDownload?: boolean;
  onFavoriteToggle?: (trackId: string, isFavorite: boolean) => void;
}

export function TrackCard({ track, showDownload = true, onFavoriteToggle }: TrackCardProps) {
  const { user } = useAuth();
  const { currentTrack, isPlaying, playTrack, pauseTrack, resumeTrack, isPreview } = useAudio();
  const { toast } = useToast();
  const [isFavorite, setIsFavorite] = useState(track.isFavorite || false);
  const [isLoading, setIsLoading] = useState(false);

  const isCurrentTrack = currentTrack?.id === track.id;
  const canPlay = isCurrentTrack && isPlaying;

  const handlePlay = () => {
    if (isCurrentTrack) {
      if (isPlaying) {
        pauseTrack();
      } else {
        resumeTrack();
      }
    } else {
      const shouldPreview = !user;
      playTrack(track, shouldPreview);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to add tracks to your favorites.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      if (isFavorite) {
        await apiCall(`/api/favorites/${track.id}`, { method: 'DELETE' });
        setIsFavorite(false);
        toast({
          title: "Removed from favorites",
          description: `${track.title} has been removed from your favorites.`,
        });
      } else {
        await apiCall('/api/favorites', {
          method: 'POST',
          body: JSON.stringify({ trackId: track.id }),
        });
        setIsFavorite(true);
        toast({
          title: "Added to favorites",
          description: `${track.title} has been added to your favorites.`,
        });
      }
      onFavoriteToggle?.(track.id, !isFavorite);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update favorites. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to download tracks.",
        variant: "destructive",
      });
      return;
    }

    if (user.planType !== 'premium') {
      toast({
        title: "Premium subscription required",
        description: "Upgrade to Premium to download tracks.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiCall(`/api/tracks/${track.id}/download`, {
        method: 'POST',
      });

      // Create download link
      const link = document.createElement('a');
      link.href = response.downloadUrl;
      link.download = `${track.artist.name} - ${track.title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Download started",
        description: `${track.title} is being downloaded.`,
      });
    } catch (error: any) {
      toast({
        title: "Download failed",
        description: error.message || "Failed to download track. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="track-card group bg-background border border-border rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2" data-testid={`track-card-${track.id}`}>
      {/* Album art placeholder */}
      <div className="w-full h-48 bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
        {track.album?.coverUrl ? (
          <img 
            src={track.album.coverUrl} 
            alt={`${track.title} cover`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-muted-foreground">
            <Play className="h-16 w-16" />
          </div>
        )}
      </div>

      <h3 className="font-semibold text-foreground mb-2 line-clamp-1" data-testid={`track-title-${track.id}`}>
        {track.title}
      </h3>
      <p className="text-muted-foreground text-sm mb-2 line-clamp-1" data-testid={`track-artist-${track.id}`}>
        {track.artist.name}
      </p>
      {track.album && (
        <p className="text-muted-foreground text-xs mb-4 line-clamp-1" data-testid={`track-album-${track.id}`}>
          {track.album.title}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button
            size="sm"
            className="play-button w-10 h-10 rounded-full p-0"
            onClick={handlePlay}
            data-testid={`play-button-${track.id}`}
          >
            {canPlay ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 ml-0.5" />
            )}
          </Button>

          {isCurrentTrack && isPlaying && (
            <div className="audio-visualizer" data-testid={`visualizer-${track.id}`}>
              <div className="audio-bar"></div>
              <div className="audio-bar"></div>
              <div className="audio-bar"></div>
              <div className="audio-bar"></div>
              <div className="audio-bar"></div>
            </div>
          )}

          {isCurrentTrack && isPreview && (
            <span className="text-xs text-secondary font-medium">Preview</span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFavoriteToggle}
            disabled={isLoading}
            className="p-2"
            data-testid={`favorite-button-${track.id}`}
          >
            <Heart 
              className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
            />
          </Button>

          {showDownload && user?.planType === 'premium' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              disabled={isLoading}
              className="p-2"
              data-testid={`download-button-${track.id}`}
            >
              <Download className="h-4 w-4 text-muted-foreground" />
            </Button>
          )}

          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span data-testid={`track-duration-${track.id}`}>
              {formatDuration(track.duration)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
