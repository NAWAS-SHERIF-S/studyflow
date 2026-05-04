import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import { useStudy } from '../context/StudyContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { TrendingUp, CheckCircle, Clock, BookOpen, AlertCircle, Calendar } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Analytics = () => {
    const { studyPlan, studyData } = useStudy();

    // --- Data Processing ---
    const totalTasks = studyPlan.reduce((acc, day) => acc + day.tasks.length, 0);
    const completedTasks = studyPlan.reduce((acc, day) => acc + day.tasks.filter(t => t.isDone).length, 0);
    const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // Mock data for "Study Hours" (since we don't track actual time yet)
    const estimatedHours = completedTasks * 0.5; // Assume 30 mins per task

    // Subject Distribution
    const subjectCounts = {};
    studyPlan.forEach(day => {
        day.tasks.forEach(task => {
            subjectCounts[task.subject] = (subjectCounts[task.subject] || 0) + 1;
        });
    });

    const chartColors = [
        'rgba(249, 115, 22, 0.8)',  // Orange
        'rgba(20, 184, 166, 0.8)',  // Teal
        'rgba(236, 72, 153, 0.8)',  // Pink
        'rgba(99, 102, 241, 0.8)',  // Indigo
        'rgba(234, 179, 8, 0.8)',   // Yellow
    ];

    const doughnutData = {
        labels: Object.keys(subjectCounts),
        datasets: [{
            data: Object.values(subjectCounts),
            backgroundColor: chartColors,
            borderColor: 'transparent',
            hoverOffset: 4,
        }],
    };

    const areaChartData = {
        labels: studyPlan.map(day => day.date.split('-').slice(1).join('/')), // MM/DD format
        datasets: [
            {
                label: 'Tasks Completed',
                data: studyPlan.map(day => day.tasks.filter(t => t.isDone).length),
                fill: true,
                borderColor: 'rgb(249, 115, 22)',
                backgroundColor: 'rgba(249, 115, 22, 0.1)',
                tension: 0.4, // Smooth curve
                pointRadius: 4,
                pointBackgroundColor: 'rgb(249, 115, 22)',
            }
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(28, 25, 23, 0.9)',
                titleColor: '#fff',
                bodyColor: '#fff',
                padding: 12,
                cornerRadius: 8,
                displayColors: false,
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(120, 113, 108, 0.2)' }, // darker grid
                ticks: { color: 'rgb(87, 83, 78)' } // stone-600
            },
            x: {
                grid: { display: false },
                ticks: { color: 'rgb(87, 83, 78)' } // stone-600
            }
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-100">
                    Performance Analytics
                </h1>
                <p className="text-stone-500 dark:text-stone-400 mt-2 font-medium">
                    Deep dive into your study metrics and productivity trends.
                </p>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KPICard
                    title="Total Progress"
                    value={`${progressPercentage}%`}
                    subtitle={`${completedTasks}/${totalTasks} Tasks`}
                    icon={TrendingUp}
                    color="text-orange-600 dark:text-orange-400"
                    bg="bg-orange-100 dark:bg-orange-900/20"
                />
                <KPICard
                    title="Estimated Study Time"
                    value={`${estimatedHours}h`}
                    subtitle="Based on completion"
                    icon={Clock}
                    color="text-teal-600 dark:text-teal-400"
                    bg="bg-teal-100 dark:bg-teal-900/20"
                />
                <KPICard
                    title="Active Subjects"
                    value={Object.keys(subjectCounts).length}
                    subtitle="Currently studying"
                    icon={BookOpen}
                    color="text-indigo-600 dark:text-indigo-400"
                    bg="bg-indigo-100 dark:bg-indigo-900/20"
                />
            </div>

            {/* Main Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-96">
                {/* Area Chart - 2 cols */}
                <Card className="lg:col-span-2 flex flex-col">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="font-serif text-xl">Study Velocity</CardTitle>
                        <select className="text-sm bg-transparent border-none text-stone-500 font-medium focus:ring-0 cursor-pointer">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </CardHeader>
                    <CardContent className="flex-1 min-h-0 relative">
                        <div className="absolute inset-0 p-4">
                            <Line data={areaChartData} options={{ ...chartOptions, maintainAspectRatio: false }} />
                        </div>
                    </CardContent>
                </Card>

                {/* Doughnut Chart - 1 col */}
                <Card className="lg:col-span-1 flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-serif text-xl">Subject Mix</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex items-center justify-center relative p-4">
                        <div className="w-full max-w-[200px] aspect-square relative">
                            <Doughnut
                                data={doughnutData}
                                options={{
                                    cutout: '70%',
                                    plugins: { legend: { display: false } }
                                }}
                            />
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-3xl font-bold text-stone-800 dark:text-stone-200">{totalTasks}</span>
                                <span className="text-xs text-stone-500 uppercase tracking-wider">Total Tasks</span>
                            </div>
                        </div>
                    </CardContent>
                    <div className="px-6 pb-6">
                        <div className="flex flex-wrap gap-2 justify-center">
                            {Object.keys(subjectCounts).map((subject, i) => (
                                <div key={subject} className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: chartColors[i % chartColors.length] }}></span>
                                    {subject}
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>

            {/* Insights Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                        <AlertCircle size={120} className="text-red-500" />
                    </div>
                    <CardHeader>
                        <CardTitle className="font-serif text-xl flex items-center gap-2">
                            <AlertCircle size={20} className="text-red-500" />
                            Focus Areas
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-stone-700 dark:text-stone-300 mb-4 font-medium">
                            Based on your tags, these subjects need more attention:
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {studyData.weakSubjects?.length > 0 ? (
                                studyData.weakSubjects.map(sub => (
                                    <span key={sub} className="px-3 py-1.5 bg-red-100 text-red-800 border border-red-200 rounded-lg text-sm font-bold dark:bg-red-900/30 dark:text-red-300 dark:border-red-900/30">
                                        {sub}
                                    </span>
                                ))
                            ) : (
                                <span className="text-stone-500 italic">No weak subjects identified. Great job!</span>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-orange-200 dark:border-orange-900/50">
                    <CardHeader>
                        <CardTitle className="font-serif text-xl flex items-center gap-2 text-stone-900 dark:text-orange-100">
                            <Calendar size={20} className="text-orange-600 dark:text-orange-400" />
                            Exam Countdown
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end gap-2">
                            <span className="text-5xl font-bold text-stone-900 dark:text-white">{studyData.examDate ? Math.max(0, Math.ceil((new Date(studyData.examDate) - new Date()) / (1000 * 60 * 60 * 24))) : 0}</span>
                            <span className="text-lg font-bold text-stone-600 dark:text-stone-400 mb-2">Days Left</span>
                        </div>
                        <p className="mt-2 text-stone-600 dark:text-stone-400 text-sm font-medium">
                            Target Date: <span className="font-bold text-stone-800 dark:text-stone-200">{studyData.examDate || 'Not set'}</span>
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

// Internal Component for small KPI cards
const KPICard = ({ title, value, subtitle, icon: Icon, color, bg }) => (
    <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-6 flex items-start justify-between">
            <div>
                <p className="text-stone-700 dark:text-stone-300 text-sm font-bold mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-stone-900 dark:text-stone-100">{value}</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-2 font-medium">{subtitle}</p>
            </div>
            <div className={twMerge("p-3 rounded-xl", bg, color)}>
                <Icon size={24} />
            </div>
        </CardContent>
    </Card>
);

export default Analytics;
