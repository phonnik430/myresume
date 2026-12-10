"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { resumeConfig } from '../config/resumeConfig';

export const BackgroundMusic = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldPlayRef = useRef(true); // Control if music is allowed to play
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");

  const { url, volume, loop } = resumeConfig.musicConfig; 

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // สร้าง Audio Instance เพียงครั้งเดียว (Singleton) เพื่อป้องกันเสียงซ้อน
  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio(url);
      audio.loop = loop;
      audio.volume = volume;
      audioRef.current = audio;

      const updateProgress = () => {
        if (audio.duration) {
          const p = (audio.currentTime / audio.duration) * 100;
          setProgress(p);
          setCurrentTime(formatTime(audio.currentTime));
        }
      };

      const setAudioData = () => {
        setDuration(formatTime(audio.duration));
      };

      audio.addEventListener('timeupdate', updateProgress);
      audio.addEventListener('loadedmetadata', setAudioData);
      
      // อัปเดตสถานะ isPlaying ตามจริงจาก audio element
      audio.onplay = () => setIsPlaying(true);
      audio.onpause = () => setIsPlaying(false);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // จัดการการโต้ตอบเพื่อเล่นเพลง (Autoplay Recovery)
  useEffect(() => {
    const startAudio = async () => {
      // If music is explicitly stopped (e.g. 404 page), do not attempt to play
      if (!shouldPlayRef.current) return;

      if (audioRef.current && audioRef.current.paused) {
        try {
          await audioRef.current.play();
          setHasInteracted(true);
          cleanup();
        } catch (err) {
          // ยังเล่นไม่ได้ (Browser ยังบล็อกอยู่)
        }
      }
    };

    const cleanup = () => {
      window.removeEventListener('click', startAudio);
      window.removeEventListener('keydown', startAudio);
      window.removeEventListener('mousemove', startAudio);
      window.removeEventListener('scroll', startAudio);
      window.removeEventListener('touchstart', startAudio);
    };

    window.addEventListener('click', startAudio);
    window.addEventListener('keydown', startAudio);
    window.addEventListener('mousemove', startAudio);
    window.addEventListener('scroll', startAudio);
    window.addEventListener('touchstart', startAudio);

    return cleanup;
  }, []);

  useEffect(() => {
    const handleStop = () => {
      shouldPlayRef.current = false; // Disallow playing
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
        setIsVisible(false); // Hide the music player
      }
    };

    const handlePlay = () => {
      shouldPlayRef.current = true; // Allow playing
      if (audioRef.current) {
        audioRef.current.play().catch(() => {
          // Auto-play might be blocked, wait for interaction
          setHasInteracted(false);
        });
        setIsPlaying(true);
        setIsVisible(true); // Show the music player
      }
    };

    window.addEventListener('music:stop', handleStop);
    window.addEventListener('music:play', handlePlay);

    // Check if we are already on 404 page (missed event)
    if (window.is404) {
      handleStop();
    }

    return () => {
      window.removeEventListener('music:stop', handleStop);
      window.removeEventListener('music:play', handlePlay);
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      audioRef.current.play().catch(console.error);
    } else {
      audioRef.current.pause();
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const newTime = (Number(e.target.value) / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(Number(e.target.value));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex items-center gap-3">
      <div className={`paper px-4 py-2.5 flex flex-col gap-1.5 transition-opacity duration-200 overflow-hidden ${isPlaying ? 'w-44 opacity-100' : 'w-0 opacity-0 pointer-events-none px-0'}`}>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-widest text-[var(--muted)]">
            <Music size={10} aria-hidden="true" /> Now playing
          </span>
          <span className="font-mono text-[10px] text-[var(--muted)]">
            {currentTime} / {duration}
          </span>
        </div>

        <div className="relative h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            aria-label="Seek background music"
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
          />
          <div
            className="absolute left-0 top-0 h-full bg-[#7c3aed] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="paper flex h-11 w-11 items-center justify-center text-[#7c3aed] transition-colors hover:border-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
      >
        {isPlaying ? (
          <Volume2 size={19} aria-hidden="true" />
        ) : (
          <VolumeX size={19} aria-hidden="true" className="text-[var(--muted)]" />
        )}
      </button>
    </div>
  );
};
