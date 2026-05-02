import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Drift',
    artist: 'AI Master',
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a73456.mp3', // Synthwave
    cover: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    title: 'Neon Pulse',
    artist: 'Digital Spirit',
    url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_0de9822790.mp3?filename=lofi-study-112191.mp3', // Lo-fi
    cover: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&h=400&fit=crop'
  },
  {
    id: '3',
    title: 'Void Runner',
    artist: 'Echo System',
    url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_3174222a2c.mp3', // Dark Techno
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 w-full max-w-sm neon-border-magenta relative overflow-hidden group">
      <audio ref={audioRef} src={currentTrack.url} />
      
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-neon-magenta/10 blur-3xl rounded-full" />
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center justify-between w-full mb-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neon-magenta animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neon-magenta group-hover:text-white transition-colors">Now Playing</span>
          </div>
          <Music className="w-4 h-4 text-neon-magenta" />
        </div>

        <div className="relative w-48 h-48 mb-6">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 1.2, opacity: 0, rotate: 10 }}
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-full h-full object-cover rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/5"
            />
          </AnimatePresence>
          
          {/* Animated Visualizer Overlay */}
          {isPlaying && (
             <div className="absolute inset-x-0 bottom-0 h-12 flex items-center justify-center gap-0.5 px-4 overflow-hidden rounded-b-xl bg-black/40 backdrop-blur-sm">
                {[...Array(24)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, Math.random() * 24 + 8, 4] }}
                    transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                    className="w-1 bg-neon-magenta/60 rounded-full"
                  />
                ))}
             </div>
          )}
        </div>

        <div className="text-center mb-6">
          <h3 className="text-xl font-bold tracking-tight mb-1">{currentTrack.title}</h3>
          <p className="text-sm text-neutral-500 font-medium tracking-wide">{currentTrack.artist}</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full mb-8 overflow-hidden relative">
          <motion.div 
            className="h-full bg-neon-magenta absolute left-0 top-0"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8">
          <button 
            onClick={handlePrev}
            className="p-2 text-neutral-400 hover:text-white transition-colors"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-neon-magenta flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,0,255,0.4)] hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
          </button>

          <button 
            onClick={handleNext}
            className="p-2 text-neutral-400 hover:text-white transition-colors"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>

        <div className="mt-8 flex items-center gap-2 text-neutral-600">
           <Volume2 className="w-4 h-4" />
           <div className="w-24 h-1 bg-white/5 rounded-full relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-2/3 bg-white/20" />
           </div>
        </div>
      </div>
    </div>
  );
}
