import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '../context/StudyContext';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { Plus, X, Calendar, BookOpen, BrainCircuit, Sparkles, Target, Trophy, Clock, Zap } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import PomodoroTimer from '../components/PomodoroTimer';

const Dashboard = () => {
    const { user } = useAuth();
    const { studyData, updateStudyData, generatePlan } = useStudy();
    const navigate = useNavigate();

    const [subjectInput, setSubjectInput] = useState('');
    const [subjects, setSubjects] = useState(studyData.subjects || []);
    const [weakSubjects, setWeakSubjects] = useState(studyData.weakSubjects || []);
    const [examDate, setExamDate] = useState(studyData.examDate || '');
    const [studyHours, setStudyHours] = useState(studyData.studyHours || 4);
    const [learningStyle, setLearningStyle] = useState(studyData.learningStyle || 'Visual');
    const [loading, setLoading] = useState(false);

    const addSubject = (e) => {
        e.preventDefault();
        if (subjectInput.trim() && !subjects.includes(subjectInput.trim())) {
            setSubjects([...subjects, subjectInput.trim()]);
            setSubjectInput('');
        }
    };

    const removeSubject = (sub) => {
        setSubjects(subjects.filter(s => s !== sub));
        setWeakSubjects(weakSubjects.filter(s => s !== sub));
    };

    const toggleWeakSubject = (sub) => {
        if (weakSubjects.includes(sub)) {
            setWeakSubjects(weakSubjects.filter(s => s !== sub));
        } else {
            setWeakSubjects([...weakSubjects, sub]);
        }
    };

    const handleGenerate = async () => {
        if (subjects.length === 0 || !examDate) return;

        setLoading(true);
        updateStudyData({
            subjects,
            weakSubjects,
            examDate,
            studyHours,
            learningStyle
        });

        await new Promise(resolve => setTimeout(resolve, 1000));
        generatePlan();
        navigate('/plan');
    };

    return (
        <div className="space-y-8 pb-8">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 glass-card p-6">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-3">
                        Welcome back, {user?.name?.split(' ')[0]}
                    </h1>
                    <p className="text-stone-800 dark:text-stone-200 mt-2 text-lg font-medium">
                        "Small steps every day lead to big results."
                    </p>
                </div>
                <div className="flex items-center gap-3 px-5 py-2.5 bg-white/50 dark:bg-stone-800/50 backdrop-blur-sm rounded-full border border-white/40 dark:border-white/10 shadow-sm">
                    <div className="p-1.5 bg-orange-100 dark:bg-orange-900/40 rounded-full text-orange-600 dark:text-orange-400">
                        <Zap size={18} fill="currentColor" />
                    </div>
                    <div>
                        <span className="block text-xs text-stone-500 dark:text-stone-400 font-medium uppercase tracking-wider">Current Streak</span>
                        <span className="block text-lg font-bold text-stone-900 dark:text-stone-100 leading-none">3 Days</span>
                    </div>
                </div>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {/* Quote of the Day - Elegant & Minimal */}
                <Card className="md:col-span-2 lg:col-span-2 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Sparkles size={120} />
                    </div>
                    <CardContent className="h-full flex flex-col justify-center p-8 relative z-10">
                        <div className="w-10 h-10 bg-stone-900 dark:bg-stone-100 rounded-full flex items-center justify-center mb-6 text-white dark:text-stone-900">
                            <Sparkles size={20} />
                        </div>
                        <p className="text-2xl md:text-3xl font-serif leading-snug text-stone-800 dark:text-stone-100">
                            "Success is not final, failure is not fatal: it is the courage to continue that counts."
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                            <div className="h-px w-12 bg-stone-300 dark:bg-stone-700"></div>
                            <span className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-widest">Winston Churchill</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Pomodoro Timer */}
                <div className="md:col-span-1 lg:col-span-1">
                    <PomodoroTimer />
                </div>

                {/* Level / Progress - Clean Glass */}
                <Card className="md:col-span-1 lg:col-span-1 flex flex-col justify-between">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-stone-500 dark:text-stone-400 text-sm font-medium uppercase tracking-wider flex items-center gap-2">
                            <Trophy size={16} /> Level Status
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-end pt-0">
                        <div className="flex items-end justify-between mb-2">
                            <span className="text-3xl font-bold text-stone-900 dark:text-stone-100">Scholar</span>
                            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-1 rounded-md">Lvl 5</span>
                        </div>
                        <div className="w-full bg-stone-100 dark:bg-stone-700 rounded-full h-2 mb-2 overflow-hidden">
                            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <p className="text-xs text-stone-500 text-right">850 / 1000 XP</p>
                    </CardContent>
                </Card>

                {/* Subjects & Goals Configuration */}
                <div className="md:col-span-3 lg:col-span-4 grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Subject Manager */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-serif text-xl border-b border-stone-100 dark:border-stone-800 pb-4">
                                <BookOpen className="text-stone-400" size={24} />
                                Manage Subjects
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6 pt-6">
                            <form onSubmit={addSubject} className="relative">
                                <Input
                                    value={subjectInput}
                                    onChange={(e) => setSubjectInput(e.target.value)}
                                    placeholder="Type a subject and press Enter..."
                                    className="pl-4 pr-12 py-4 text-lg bg-stone-50/50 dark:bg-stone-900/50 border-stone-200 dark:border-stone-700 focus:ring-0 focus:border-stone-400"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-lg hover:opacity-90 transition-opacity"
                                >
                                    <Plus size={20} />
                                </button>
                            </form>

                            <div className="min-h-[100px]">
                                <p className="text-xs text-stone-400 font-medium uppercase tracking-wider mb-3">Your Subjects</p>
                                <div className="flex flex-wrap gap-2">
                                    {subjects.length === 0 ? (
                                        <div className="w-full py-8 text-center text-stone-400 border-2 border-dashed border-stone-200 dark:border-stone-700 rounded-xl">
                                            Start by adding your study subjects above.
                                        </div>
                                    ) : (
                                        subjects.map(sub => (
                                            <div key={sub} className={twMerge(
                                                "group flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all cursor-pointer border hover:shadow-md",
                                                weakSubjects.includes(sub)
                                                    ? "bg-red-50 text-red-800 border-red-100 dark:bg-red-900/30 dark:text-red-200 dark:border-red-800"
                                                    : "bg-white text-stone-700 border-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:border-stone-700"
                                            )}>
                                                <span onClick={() => toggleWeakSubject(sub)} className="font-medium">{sub}</span>
                                                <button onClick={() => removeSubject(sub)} className="text-stone-300 hover:text-red-500 transition-colors">
                                                    <X size={14} />
                                                </button>
                                                {weakSubjects.includes(sub) && <span className="text-[10px] uppercase font-bold text-red-500">Weak</span>}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Settings & Action */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 font-serif text-xl border-b border-stone-100 dark:border-stone-800 pb-4">
                                    <Target className="text-stone-400" size={24} />
                                    Study Goals
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-6">
                                <div>
                                    <label className="text-xs text-stone-500 uppercase tracking-wider font-bold mb-2 block">Exam Date</label>
                                    <Input
                                        type="date"
                                        value={examDate}
                                        onChange={(e) => setExamDate(e.target.value)}
                                        className="bg-stone-50/50 dark:bg-stone-900/50"
                                        required
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <label className="text-xs text-stone-500 uppercase tracking-wider font-bold">Daily Intensity</label>
                                        <span className="text-xl font-bold text-stone-900 dark:text-stone-100">{studyHours} hrs</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="1"
                                        max="12"
                                        value={studyHours}
                                        onChange={(e) => setStudyHours(parseInt(e.target.value))}
                                        className="w-full accent-stone-900 dark:accent-stone-100 h-1.5 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="flex justify-between text-xs text-stone-400 mt-2">
                                        <span>Light</span>
                                        <span>Intense</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-stone-500 uppercase tracking-wider font-bold mb-2 block">Learning Style</label>
                                    <select
                                        value={learningStyle}
                                        onChange={(e) => setLearningStyle(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400 dark:bg-stone-900 dark:border-stone-700 dark:text-stone-200 transition-all appearance-none cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800"
                                    >
                                        <option value="Visual">Visual (Charts, Diagrams)</option>
                                        <option value="Auditory">Auditory (Lectures)</option>
                                        <option value="Kinesthetic">Kinesthetic (Hands-on)</option>
                                        <option value="Reading">Reading/Writing</option>
                                    </select>
                                </div>
                            </CardContent>
                        </Card>

                        <button
                            onClick={handleGenerate}
                            disabled={loading || subjects.length === 0 || !examDate}
                            className="w-full py-4 text-lg font-bold bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
                        >
                            {loading ? <Clock className="animate-spin" /> : <BrainCircuit />}
                            {loading ? 'Generating...' : 'Generate Plan'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
