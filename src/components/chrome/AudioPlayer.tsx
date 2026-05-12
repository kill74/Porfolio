import { useState, useRef, useEffect, useCallback } from "react";
import { useDraggable } from "@/hooks/use-draggable";
import { PixelButton } from "./PixelButton";

const TRACKS = [
  {
    title: "01. chill_out_lofi_mix.mp3",
    url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3",
  },
  {
    title: "02. 8_bit_arcade_fun.mp3",
    url: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3",
  },
  {
    title: "03. retro_synthwave_run.mp3",
    url: "https://cdn.pixabay.com/download/audio/2021/08/04/audio_12b0c7443c.mp3",
  },
];

export function AudioPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { position, isDragging, onPointerDown, onPointerMove, onPointerUp, dragRef } = useDraggable(
    { x: 20, y: 20 },
  );

  const nextTrack = useCallback(() => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  }, []);

  const prevTrack = useCallback(() => {
    setTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [trackIndex, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const onEnded = () => {
      setIsPlaying(false);
      nextTrack();
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("ended", onEnded);
    };
  }, [nextTrack]);

  if (!isOpen) {
    return (
      <PixelButton
        tone="magenta"
        className="fixed bottom-4 right-4 z-50 !p-3"
        onClick={() => setIsOpen(true)}
        aria-label="Open audio player"
      >
        ♪ PLAYER
      </PixelButton>
    );
  }

  return (
    <div
      ref={dragRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      className="fixed z-50 pixel-border bg-paper pixel-shadow-sm touch-none select-none"
      style={{ left: position.x, top: position.y }}
    >
      <audio ref={audioRef} src={TRACKS[trackIndex].url} aria-label="Audio player" />

      <div
        className={`bg-ink text-paper px-2 py-1 flex items-center font-pixel text-[10px] ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        <span className="flex-1">
          WINAMP - PLAYER [{trackIndex + 1}/{TRACKS.length}]
        </span>
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setIsOpen(false)}
          className="hover:text-retro-magenta px-1 cursor-pointer"
          aria-label="Close player"
        >
          X
        </button>
      </div>

      <div className="p-3" onPointerDown={(e) => e.stopPropagation()}>
        <div className="pixel-border bg-ink p-2 mb-3">
          <div className="font-pixel text-[10px] text-retro-lime mb-1 overflow-hidden whitespace-nowrap">
            <div className={isPlaying ? "animate-marquee" : ""}>► {TRACKS[trackIndex].title}</div>
          </div>
          <div className="h-2 w-full bg-paper/20 pixel-border">
            <div
              className="h-full bg-retro-cyan transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex gap-2 justify-center">
          <PixelButton tone="yellow" className="!p-2 flex-1" onClick={prevTrack}>
            |◄◄
          </PixelButton>
          <PixelButton
            tone={isPlaying ? "magenta" : "cyan"}
            className="!p-2 flex-[2]"
            onClick={togglePlay}
          >
            {isPlaying ? "❚❚ PAUSE" : "► PLAY"}
          </PixelButton>
          <PixelButton tone="lime" className="!p-2 flex-1" onClick={nextTrack}>
            ►►|
          </PixelButton>
        </div>
      </div>
    </div>
  );
}
