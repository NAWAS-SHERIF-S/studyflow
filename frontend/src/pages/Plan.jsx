import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '../context/StudyContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { CheckCircle, Circle, Calendar, BookOpen } from 'lucide-react';
import Button from '../components/Button';
import { twMerge } from 'tailwind-merge';

const Plan = () => {
    const { studyPlan, toggleTaskCompletion } = useStudy();
    const navigate = useNavigate();

    // useEffect(() => {
    //     if (!studyPlan || studyPlan.length === 0) {
    //         navigate('/dashboard');
    //     }
    // }, [studyPlan, navigate]);

    if (!studyPlan || studyPlan.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
                <div className="w-24 h-24 bg-orange-100 dark:bg-stone-800 rounded-full flex items-center justify-center mb-2">
                    <Calendar size={48} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                    <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">No Study Plan Yet</h2>
                    <p className="text-stone-500 dark:text-stone-400 mt-2 max-w-md mx-auto">
                        You haven't generated a study plan yet. Go to the dashboard to set your subjects and goals.
                    </p>
                </div>
                <Button onClick={() => navigate('/dashboard')} className="px-8 py-3">
                    Create Study Plan
                </Button>
            </div>
        );
    }

    // Calculate total progress
    const totalTasks = studyPlan.reduce((acc, day) => acc + day.tasks.length, 0);
    const completedTasks = studyPlan.reduce((acc, day) => acc + day.tasks.filter(t => t.isDone).length, 0);
    const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Study Plan</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Follow your daily schedule to reach your goals.</p>
                </div>

                <Card className="min-w-[200px] bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-800">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Total Progress</p>
                            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{progressPercentage}%</p>
                        </div>
                        <div className="h-10 w-10 relative">
                            {/* Simple circular progress indicator */}
                            <svg className="h-full w-full" viewBox="0 0 36 36">
                                <path
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="#E0E7FF"
                                    strokeWidth="4"
                                />
                                <path
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="#4F46E5"
                                    strokeWidth="4"
                                    strokeDasharray={`${progressPercentage}, 100`}
                                />
                            </svg>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6">
                {studyPlan.map((day) => (
                    <Card key={day.id} className={twMerge(
                        "transition-all duration-300",
                        day.completed ? "opacity-75 bg-white/30 dark:bg-stone-900/30 grayscale-[0.5]" : "hover:bg-white/60 dark:hover:bg-stone-900/60"
                    )}>
                        <CardHeader className="flex flex-row items-center justify-between py-4 border-b border-stone-200/30 dark:border-stone-700/30">
                            <div className="flex items-center gap-3">
                                <div className={twMerge(
                                    "p-2 rounded-lg backdrop-blur-md",
                                    day.completed ? "bg-green-100/50 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-indigo-100/50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400"
                                )}>
                                    <Calendar size={20} />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">{day.dayName}</CardTitle>
                                    <p className="text-sm text-gray-500">{day.date}</p>
                                </div>
                            </div>
                            {day.completed && (
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium dark:bg-green-900/30 dark:text-green-400">
                                    Completed
                                </span>
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {day.tasks.map((task, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/40 dark:hover:bg-stone-800/40 transition-colors cursor-pointer group border border-transparent hover:border-stone-200/30 dark:hover:border-stone-700/30"
                                        onClick={() => toggleTaskCompletion(day.id, index)}
                                    >
                                        <div className={twMerge(
                                            "mt-0.5 transition-colors",
                                            task.isDone ? "text-green-500" : "text-gray-300 group-hover:text-indigo-400"
                                        )}>
                                            {task.isDone ? <CheckCircle size={20} /> : <Circle size={20} />}
                                        </div>
                                        <div>
                                            <p className={twMerge(
                                                "font-medium transition-all",
                                                task.isDone ? "text-gray-400 line-through" : "text-gray-900 dark:text-gray-200"
                                            )}>
                                                {task.subject}
                                            </p>
                                            <p className="text-sm text-gray-500">{task.topic}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Plan;
