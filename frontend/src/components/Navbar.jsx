import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LayoutDashboard, BookOpen, PieChart, LogOut, Menu, X, Sun, Moon, Bot, Library, Layers } from 'lucide-react';
import { useState } from 'react';
import Button from './Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    const NavLink = ({ to, icon: Icon, children }) => (
        <Link
            to={to}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(to)
                ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
                }`}
        >
            <Icon size={18} />
            {children}
        </Link>
    );

    return (
        <nav className="glass sticky top-0 z-40 transition-colors duration-200 border-b border-stone-200/50 dark:border-stone-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                                <BookOpen className="text-white" size={20} />
                            </div>
                            <div className="flex items-center">
                                <span className="font-serif font-bold text-2xl text-stone-800 dark:text-orange-50">
                                    Study<span className="text-orange-600 dark:text-orange-400">Flow</span>
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Menu - Hidden since we have Sidebar now, or optional */}
                    <div className="hidden md:hidden lg:hidden items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        {user ? (
                            <>
                                <NavLink to="/dashboard" icon={LayoutDashboard}>Dashboard</NavLink>
                                <NavLink to="/plan" icon={BookOpen}>My Plan</NavLink>
                                <NavLink to="/analytics" icon={PieChart}>Analytics</NavLink>
                                <div className="border-l border-gray-200 dark:border-gray-700 h-6 mx-2"></div>
                                <div className="flex items-center gap-4">
                                    <div className="hidden lg:flex items-center gap-2 mr-4 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-xs font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                                        <span>Lvl 5</span>
                                        <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500 w-[70%]"></div>
                                        </div>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        {user.name}
                                    </span>
                                    <Button variant="outline" onClick={logout} className="py-1 px-3 text-sm flex items-center gap-2">
                                        <LogOut size={16} />
                                        Logout
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login">
                                    <Button variant="outline" className="py-1.5">Log in</Button>
                                </Link>
                                <Link to="/register">
                                    <Button className="py-1.5">Sign up</Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors focus:outline-none"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 dark:hover:bg-gray-700"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-white/20 dark:border-white/10 transition-colors duration-200">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {user ? (
                            <>
                                <NavLink to="/dashboard" icon={LayoutDashboard}>Dashboard</NavLink>
                                <NavLink to="/plan" icon={BookOpen}>Study Plan</NavLink>
                                <NavLink to="/analytics" icon={PieChart}>Analytics</NavLink>
                                <NavLink to="/tutor" icon={Bot}>AI Tutor</NavLink>
                                <NavLink to="/resources" icon={Library}>Resources</NavLink>
                                <NavLink to="/flashcards" icon={Layers}>Flashcards</NavLink>
                                <div className="border-t border-gray-200 dark:border-gray-700 my-2 pt-2">
                                    <div className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                                        Signed in as {user.name}
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="space-y-2 px-3 pb-3">
                                <Link to="/login" className="block w-full">
                                    <Button variant="outline" className="w-full justify-center">Log in</Button>
                                </Link>
                                <Link to="/register" className="block w-full">
                                    <Button className="w-full justify-center">Sign up</Button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
