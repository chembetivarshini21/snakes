import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2, Disc } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  cover: string;
  url: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Cyberpunk Pulse",
    artist: "AI Gen: Synth-X",
    cover: "https://picsum.photos/seed/cyber/400/400",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: 2,
    title: "Midnight Drive",
    artist: "AI Gen: RetroWave",
    cover: "https://picsum.photos/seed/drive/400/400",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "from-pink-500 to-purple-600"
  },
  {
    id: 3,
    title: "Neon Rain",
    artist: "AI Gen: Lofi-Bot",
    cover: "https://picsum.photos/seed/neon/400/400",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "from-green-500 to-emerald-600"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Playback blocked:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback blocked:", e));
      }
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full flex items-center justify-between gap-12">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />

      {/* Now Playing */}
      <div className="flex items-center gap-4 min-w-[240px]">
        <div className="w-[60px] h-[60px] bg-gradient-to-br from-[#111] to-[#333] border border-neon-blue rounded-lg overflow-hidden flex-shrink-0">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white truncate">{currentTrack.title}</div>
          <div className="text-xs text-[#666] truncate">{currentTrack.artist}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-8">
        <button
          onClick={skipBackward}
          className="text-white font-bold uppercase tracking-[2px] text-[14px] hover:text-neon-blue transition-colors"
        >
          Prev
        </button>

        <button
          onClick={togglePlay}
          className="w-[50px] h-[50px] rounded-full bg-neon-green text-black flex items-center justify-center font-bold text-[10px] hover:scale-105 transition-transform active:scale-95"
        >
          {isPlaying ? 'PAUSE' : 'PLAY'}
        </button>

        <button
          onClick={skipForward}
          className="text-white font-bold uppercase tracking-[2px] text-[14px] hover:text-neon-blue transition-colors"
        >
          Next
        </button>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-5 flex-1 max-w-[400px]">
        <div className="text-xs text-[#666] font-mono">{formatTime(audioRef.current?.currentTime || 0)}</div>
        <div className="flex-1 h-1 bg-[#222] rounded-full relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-neon-blue shadow-[0_0_10px_#00F3FF]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-xs text-[#666] font-mono">{formatTime(duration)}</div>
      </div>
    </div>
  );
};
