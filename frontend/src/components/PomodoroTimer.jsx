import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import Button from './Button';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

const PomodoroTimer = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // 'focus', 'short', 'long'
    const timerRef = useRef(null);

    const MODES = {
        focus: { label: 'Focus', time: 25 * 60, icon: Brain, color: 'text-orange-600 dark:text-orange-400' },
        short: { label: 'Short Break', time: 5 * 60, icon: Coffee, color: 'text-stone-600 dark:text-stone-400' },
        long: { label: 'Long Break', time: 15 * 60, icon: Coffee, color: 'text-stone-600 dark:text-stone-400' },
    };

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            clearInterval(timerRef.current);
            // Play sound or notification here
        }

        return () => clearInterval(timerRef.current);
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(MODES[mode].time);
    };

    const changeMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(MODES[newMode].time);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const CurrentIcon = MODES[mode].icon;

    return (
        <Card className="h-full">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                    <CurrentIcon size={20} className={MODES[mode].color} />
                    Pomodoro Timer
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-6">
                <div className="flex bg-stone-200/40 dark:bg-stone-800/40 p-1 rounded-xl backdrop-blur-sm border border-white/10">
                    {Object.keys(MODES).map((m) => (
                        <button
                            key={m}
                            onClick={() => changeMode(m)}
                            className={twMerge(
                                "px-3 py-1 text-xs font-medium rounded-lg transition-all",
                                mode === m
                                    ? "bg-white/80 dark:bg-stone-700/80 shadow-sm text-stone-900 dark:text-white backdrop-blur-md"
                                    : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200"
                            )}
                        >
                            {MODES[m].label}
                        </button>
                    ))}
                </div>

                <div className="text-6xl font-bold font-mono tracking-wider text-gray-900 dark:text-white tabular-nums">
                    {formatTime(timeLeft)}
                </div>

                <div className="flex gap-3">
                    <Button
                        onClick={toggleTimer}
                        variant={isActive ? "secondary" : "primary"}
                        className="w-24 flex justify-center"
                    >
                        {isActive ? <Pause size={20} /> : <Play size={20} />}
                    </Button>
                    <Button onClick={resetTimer} variant="outline">
                        <RotateCcw size={20} />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default PomodoroTimer;
