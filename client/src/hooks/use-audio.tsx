import { createContext, useContext, useState, useRef, ReactNode } from 'react';
import { TrackWithDetails } from '@shared/schema';

interface AudioContextType {
  currentTrack: TrackWithDetails | null;
  isPlaying: boolean;
  isPreview: boolean;
  progress: number;
  duration: number;
  volume: number;
  playTrack: (track: TrackWithDetails, preview?: boolean) => void;
  pauseTrack: () => void;
  resumeTrack: () => void;
  stopTrack: () => void;
  setVolume: (volume: number) => void;
  seek: (time: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<TrackWithDetails | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previewTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const playTrack = (track: TrackWithDetails, preview = false) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    if (previewTimeoutRef.current) {
      clearTimeout(previewTimeoutRef.current);
    }

    setCurrentTrack(track);
    setIsPreview(preview);
    setProgress(0);

    // Create new audio element
    const audio = new Audio(track.audioUrl);
    audio.volume = volume;
    audioRef.current = audio;

    audio.addEventListener('loadedmetadata', () => {
      setDuration(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
      setProgress(audio.currentTime);
    });

    audio.addEventListener('ended', () => {
      setIsPlaying(false);
      setCurrentTrack(null);
      setProgress(0);
    });

    audio.play();
    setIsPlaying(true);

    // If preview mode, stop after 20 seconds
    if (preview) {
      previewTimeoutRef.current = setTimeout(() => {
        audio.pause();
        setIsPlaying(false);
        setCurrentTrack(null);
        setProgress(0);
      }, 20000);
    }

    // Track the stream
    // Note: In a real implementation, you'd send this to your analytics endpoint
    console.log('Playing track:', track.title, 'Preview:', preview);
  };

  const pauseTrack = () => {
    if (audioRef.current && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const resumeTrack = () => {
    if (audioRef.current && !isPlaying) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const stopTrack = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (previewTimeoutRef.current) {
      clearTimeout(previewTimeoutRef.current);
    }
    setIsPlaying(false);
    setCurrentTrack(null);
    setProgress(0);
  };

  const setVolume = (newVolume: number) => {
    setVolumeState(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  };

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        isPreview,
        progress,
        duration,
        volume,
        playTrack,
        pauseTrack,
        resumeTrack,
        stopTrack,
        setVolume,
        seek,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
