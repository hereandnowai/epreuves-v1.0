import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface RestrictedAudioPlayerProps {
  src: string;
  onEnded?: () => void;
}

const RestrictedAudioPlayer: React.FC<RestrictedAudioPlayerProps> = ({ src, onEnded }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => {
        console.error("Auto-play failed:", err);
        // Some browsers block auto-play without user interaction
      });
    }
  }, [src]);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    if (newVolume > 0) setIsMuted(false);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      const newMuted = !isMuted;
      setIsMuted(newMuted);
      audioRef.current.muted = newMuted;
    }
  };

  return (
    <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center space-x-4 shadow-lg border border-slate-700">
      <audio 
        ref={audioRef} 
        src={src} 
        onEnded={onEnded}
        autoPlay
      />
      
      <div className="flex items-center space-x-3 flex-1">
        <button 
          onClick={toggleMute}
          className="p-2 hover:bg-slate-800 rounded-full transition-colors"
        >
          {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        
        <div className="flex-1 flex items-center space-x-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Volume</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="flex-1 h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer accent-canada-red"
          />
        </div>
      </div>
      
      <div className="px-3 py-1 bg-canada-red/10 border border-canada-red/20 rounded-full">
        <span className="text-[10px] font-black text-canada-red uppercase tracking-widest animate-pulse">Audio en cours</span>
      </div>
    </div>
  );
};

export default RestrictedAudioPlayer;
