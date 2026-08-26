'use client';

import { useState } from 'react';
import Head from 'next/head';
import Hero from '@/components/Hero';
import Playlist from '@/components/Playlist';
import FlipCards from '@/components/FlipCards';
import Confetti from '@/components/Confetti';
import PersistentMusicPlayer from '@/components/PersistentMusicPlayer';
import { Toaster } from '@/lib/toast';

interface Track {
  id: number;
  title: string;
  description: string;
  image: string;
  audio: string;
}

const tracks: Track[] = [
  {
    id: 1,
    title: 'Dil Cheeze Tujhe Dedi',
    description: 'You own this heart — dedicated to you 💞',
    image: '/assets/music1.png',
    audio: '/assets/music1-Bpgt1BZ5.mp3',
  },
  {
    id: 2,
    title: 'If the world was ending',
    description: "Even if the world ends, I'd still find you 🤍",
    image: '/assets/music2.png',
    audio: '/assets/music2-mdcMq3L1.mp3',
  },
  {
    id: 3,
    title: 'Dil ka Jo Haal hai',
    description: 'Tu Kaare Dil Bekarar 💞',
    image: '/assets/music3.png',
    audio: '/assets/music3-ClPh4k2q.mp3',
  },
];

export default function Home() {
  const [isGiftOpened, setIsGiftOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFlipCards, setShowFlipCards] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handleOpenGift = () => {
    setIsGiftOpened(true);
    setShowConfetti(true);
  };

  const handleConfettiComplete = () => {
    setShowConfetti(false);
  };

  const handleContinue = () => {
  setShowFlipCards(true);
  };

  const handleRestart = () => {
  setIsGiftOpened(false);
  setShowFlipCards(false);
  setShowConfetti(false);
  
  setCurrentTrack(null);
  setIsPlaying(false);
  setCurrentTime(0);
  setDuration(0);
  };

  const toastOptions = {
    duration: 3000,
    style: {
      background: 'var(--primary)',
      color: 'var(--text)',
      borderRadius: '12px',
      padding: '12px 20px',
      fontSize: '14px',
    },
  };

  return (
    <>
      <Head>
        <title>Something for You</title>

        <meta
          name="description"
          content="A special surprise for you"
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        <meta
          name="keywords"
          content="A special surprise for you"
        />

        <meta name="author" content="Made with 💕" />

        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Happy National Princess Day 👑" />

        <meta
          property="og:description"
          content="A special surprise for National Princess Day - A delightful interactive experience with love letters, music, and memories"
        />

        <meta property="og:image" content="/og-image.jpg" />

        <meta
          property="og:url"
          content="https://national-princess-day.vercel.app"
        />

        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Happy National Princess Day 👑"
        />

        <meta
          name="twitter:description"
          content="A special surprise for National Princess Day"
        />

        <meta name="twitter:image" content="/og-image.jpg" />

        <meta name="theme-color" content="#fff8e7" />

        <link
          rel="canonical"
          href="https://national-princess-day.vercel.app"
        />
      </Head>

      <main className="min-h-screen">

        {/* HERO */}
        {!isGiftOpened && (
          <Hero
            onOpenGift={handleOpenGift}
            isGiftOpened={isGiftOpened}
          />
        )}

        {/* PLAYLIST */}
        {isGiftOpened && !showFlipCards && (
          <Playlist
            onContinue={handleContinue}
            onTrackSelect={(track) => {
              setCurrentTrack(track);
              setCurrentTime(0);
              setDuration(0);
              setIsPlaying(true);
            }}
          />
        )}

        {showFlipCards && (
          <FlipCards onRestart={handleRestart} />
        )}
        
        <PersistentMusicPlayer
          track={currentTrack}
          isPlaying={isPlaying}
          onPlayingChange={setIsPlaying}
          currentTime={currentTime}
          duration={duration}
          onTimeChange={setCurrentTime}
          onDurationChange={setDuration}
        />



        {/* CONFETTI */}
        <Confetti
          trigger={showConfetti}
          onComplete={handleConfettiComplete}
        />

        {/* FOOTER */}
        <footer className="px-4 py-8 text-center text-text/60 relative z-50">
          <p className="text-sm">
            Letter —{' '}
            {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>

          <p className="text-xs mt-2">
            Made by Asep
          </p>
        </footer>
      </main>

      <Toaster
        position="bottom-center"
        toastOptions={toastOptions}
      />
    </>
  );
}