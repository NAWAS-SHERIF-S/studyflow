import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, Volume2, VolumeX, Music } from 'lucide-react';

const tracks = [
    { title: 'Zen Garden', url: 'https://cdn.pixabay.com/download/audio/2022/11/02/audio_9a87d6056e.mp3?filename=soft-rain-ambient-111163.mp3' },
    { title: 'Deep Focus', url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112762.mp3' },
    { title: 'Night Rain', url: 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_344a70a448.mp3?filename=nature-sounds-night-rain-8765.mp3' }
];

const MusicPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Audio play failed:", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying, currentTrackIndex]);

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
    };

    const nextTrack = () => {
        setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
        setIsPlaying(true);
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <div className="mx-4 mb-4 p-4 bg-stone-900/5 dark:bg-white/5 rounded-xl border border-stone-200/50 dark:border-stone-800/50 backdrop-blur-md">
            <audio
                ref={audioRef}
                src={tracks[currentTrackIndex].url}
                onEnded={nextTrack}
                loop={false}
            />

            <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Music size={18} className={isPlaying ? "animate-pulse" : ""} />
                </div>
                <div className="overflow-hidden">
                    <p className="text-sm font-bold text-stone-800 dark:text-stone-200 truncate">
                        {tracks[currentTrackIndex].title}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-500 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Focus Mode
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <button
                    onClick={toggleMute}
                    className="p-2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors"
                >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>

                <button
                    onClick={togglePlay}
                    className="w-10 h-10 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                >
                    {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                </button>

                <button
                    onClick={nextTrack}
                    className="p-2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors"
                >
                    <SkipForward size={16} />
                </button>
            </div>
        </div>
    );
};

export default MusicPlayer;
