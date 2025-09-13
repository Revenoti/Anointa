import { useAudio } from '@/hooks/use-audio';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  X,
  Info 
} from 'lucide-react';
import { Link } from 'wouter';

export function AudioPlayer() {
  const { user } = useAuth();
  const {
    currentTrack,
    isPlaying,
    isPreview,
    progress,
    duration,
    volume,
    pauseTrack,
    resumeTrack,
    stopTrack,
    setVolume,
    seek,
  } = useAudio();

  if (!currentTrack) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (value: number[]) => {
    seek(value[0]);
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] / 100);
  };

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-2xl z-40"
      data-testid="audio-player"
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Track info */}
          <div className="flex items-center space-x-4 min-w-0 flex-1">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
              {currentTrack.album?.coverUrl ? (
                <img 
                  src={currentTrack.album.coverUrl} 
                  alt={`${currentTrack.title} cover`}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <Play className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-sm truncate" data-testid="player-track-title">
                {currentTrack.title}
              </h4>
              <p className="text-xs text-muted-foreground truncate" data-testid="player-track-artist">
                {currentTrack.artist.name}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              data-testid="player-previous-button"
            >
              <SkipBack className="h-4 w-4" />
            </Button>

            <Button
              size="sm"
              className="w-10 h-10 rounded-full p-0"
              onClick={isPlaying ? pauseTrack : resumeTrack}
              data-testid="player-play-pause-button"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 ml-0.5" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              data-testid="player-next-button"
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          {/* Progress and controls */}
          <div className="flex items-center space-x-4 flex-1 justify-end">
            <span className="text-xs text-muted-foreground" data-testid="player-current-time">
              {formatTime(progress)}
            </span>
            
            <div className="w-32">
              <Slider
                value={[progress]}
                max={duration || 100}
                step={1}
                onValueChange={handleProgressChange}
                className="w-full"
                data-testid="player-progress-slider"
              />
            </div>
            
            <span className="text-xs text-muted-foreground" data-testid="player-duration">
              {isPreview ? '0:20' : formatTime(duration)}
            </span>

            <div className="flex items-center space-x-2">
              <Volume2 className="h-4 w-4 text-muted-foreground" />
              <div className="w-20">
                <Slider
                  value={[volume * 100]}
                  max={100}
                  step={1}
                  onValueChange={handleVolumeChange}
                  className="w-full"
                  data-testid="player-volume-slider"
                />
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={stopTrack}
              className="text-muted-foreground hover:text-foreground"
              data-testid="player-close-button"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Preview notice */}
        {isPreview && (
          <div className="mt-2 text-center">
            <p className="text-xs text-muted-foreground flex items-center justify-center space-x-1">
              <Info className="h-3 w-3" />
              <span>Preview mode - </span>
              <Link href="/auth" className="text-primary hover:text-primary/80 font-medium">
                Sign up for unlimited streaming
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
