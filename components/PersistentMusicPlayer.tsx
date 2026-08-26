'use client';

import { useEffect, useRef, useState } from 'react';

interface Track {
  id: number;
  title: string;
  description: string;
  image: string;
  audio: string;
}

interface PersistentMusicPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  currentTime: number;
  duration: number;
  onTimeChange: (time: number) => void;
  onDurationChange: (duration: number) => void;
}

export default function PersistentMusicPlayer({
  track,
  isPlaying,
  onPlayingChange,
  currentTime,
  duration,
  onTimeChange,
  onDurationChange,
}: PersistentMusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!track || !audioRef.current) return;

    const audio = audioRef.current;

    const updateTime = () => onTimeChange(audio.currentTime);
    const updateDuration = () => onDurationChange(audio.duration);
    const handlePlay = () => onPlayingChange(true);
    const handlePause = () => onPlayingChange(false);
    const handleEnded = () => {
      onPlayingChange(false);
      onTimeChange(0);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [track, onPlayingChange, onTimeChange, onDurationChange]);

  useEffect(() => {
    if (!audioRef.current || !track) return;

    if (isPlaying) {
      audioRef.current.play().catch((error) => {
        console.error('Failed to play audio:', error);
        onPlayingChange(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, track, onPlayingChange]);

  if (!track) return null;

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    onPlayingChange(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      onTimeChange(newTime);
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-xl">
      <div className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md border border-pink-200 shadow-xl px-4 py-3">

        {/* Cover */}
        <img
          src={track.image}
          alt={track.title}
          className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
        />

        {/* Info + progress */}
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-[#1b0d14] truncate">
            {track.title}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#9a4c73]">
              {formatTime(currentTime)}
            </span>

            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 h-1 accent-[#f04299] cursor-pointer"
            />

            <span className="text-[10px] text-[#9a4c73]">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Play / Pause */}
        <button
          onClick={handlePlayPause}
          className="w-10 h-10 rounded-full bg-[#f04299] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform flex-shrink-0"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>

        <audio
          ref={audioRef}
          src={track.audio}
          preload="metadata"
        />
      </div>
    </div>
  );
}