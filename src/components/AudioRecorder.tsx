import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Trash2, Loader2, CheckCircle } from 'lucide-react';

interface AudioRecorderProps {
  onRecordingComplete: (blob: Blob) => void;
  maxDuration?: number; // in seconds
}

const AudioRecorder: React.FC<AudioRecorderProps> = ({ onRecordingComplete, maxDuration = 120 }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);

      timerRef.current = setInterval(() => {
        setDuration(prev => {
          if (prev >= maxDuration) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Impossible d\'accéder au microphone. Veuillez vérifier les permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const resetRecording = () => {
    setAudioBlob(null);
    setAudioUrl(null);
    setDuration(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-200 shadow-inner">
      <div className="flex flex-col items-center space-y-6">
        <div className="relative">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 ${
            isRecording ? 'bg-red-500 animate-pulse shadow-lg shadow-red-200' : 'bg-white shadow-md'
          }`}>
            {isRecording ? (
              <Mic size={40} className="text-white" />
            ) : (
              <Mic size={40} className="text-slate-400" />
            )}
          </div>
          {isRecording && (
            <div className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest">
              REC
            </div>
          )}
        </div>

        <div className="text-center">
          <p className="text-3xl font-black text-slate-900 tabular-nums mb-1">
            {formatTime(duration)}
          </p>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            {isRecording ? 'Enregistrement en cours...' : audioBlob ? 'Enregistrement terminé' : 'Prêt à enregistrer'}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {!isRecording && !audioBlob && (
            <button
              onClick={startRecording}
              className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition-all shadow-lg flex items-center space-x-2"
            >
              <Mic size={20} />
              <span>Commencer</span>
            </button>
          )}

          {isRecording && (
            <button
              onClick={stopRecording}
              className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-lg flex items-center space-x-2"
            >
              <Square size={20} />
              <span>Arrêter</span>
            </button>
          )}

          {audioBlob && (
            <>
              <audio src={audioUrl!} controls className="h-12" />
              <button
                onClick={resetRecording}
                className="p-4 bg-white text-slate-400 rounded-2xl border border-slate-200 hover:text-red-600 hover:border-red-100 transition-all"
                title="Supprimer et recommencer"
              >
                <Trash2 size={20} />
              </button>
            </>
          )}
        </div>

        {audioBlob && (
          <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-4 py-2 rounded-full border border-green-100">
            <CheckCircle size={16} />
            <span className="text-xs font-black uppercase tracking-widest">Enregistrement sauvegardé</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioRecorder;
