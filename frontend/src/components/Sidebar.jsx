import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
    LayoutDashboard,
    Calendar,
    PieChart,
    BookOpen,
    Bot,
    LogOut,
    Sun,
    Moon,
    Library,
    Layers
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import MusicPlayer from './MusicPlayer';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/plan', icon: Calendar, label: 'Study Plan' },
        { path: '/analytics', icon: PieChart, label: 'Analytics' },
        { path: '/tutor', icon: Bot, label: 'AI Tutor' },
        { path: '/resources', icon: Library, label: 'Smart Resources' },
        { path: '/flashcards', icon: Layers, label: 'Flashcards' },
    ];

    return (
        <aside className="w-64 h-screen fixed left-0 top-0 glass border-r-0 flex flex-col transition-all z-50 hidden md:flex">
            {/* Brand */}
            <div className="h-16 flex items-center px-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center rotate-3">
                        <BookOpen className="text-white" size={20} />
                    </div>
                    <span className="font-serif font-bold text-xl text-stone-800 dark:text-orange-50">
                        Study<span className="text-orange-600 dark:text-orange-400">Flow</span>
                    </span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            twMerge(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all font-medium",
                                isActive
                                    ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 shadow-sm"
                                    : "text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800/50 hover:text-stone-900 dark:hover:text-stone-200"
                            )
                        }
                    >
                        <item.icon size={20} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Music Player */}
            <div className="mt-auto">
                <MusicPlayer />
            </div>

            {/* User & Settings */}
            <div className="p-4 border-t border-stone-200/50 dark:border-stone-800/50 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-700 dark:text-orange-300 font-bold text-sm">
                            {user?.name?.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-stone-900 dark:text-stone-100 truncate w-24">
                                {user?.name}
                            </span>
                            <span className="text-xs text-stone-500 dark:text-stone-500">Free Plan</span>
                        </div>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>

                <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                    <LogOut size={18} />
                    Sign Out
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
