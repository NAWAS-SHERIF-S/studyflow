import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { BookOpen, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (email && password) {
                const result = await login(email, password);
                if (result.success) {
                    navigate('/dashboard');
                } else {
                    setError(result.error || 'Invalid credentials');
                }
            } else {
                setError('Please fill in all fields');
            }
        } catch (err) {
            setError('Failed to sign in');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex overflow-hidden font-sans text-stone-900 dark:text-stone-100">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 glass border-y-0 border-l-0 rounded-none z-10 transition-all duration-200">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <div className="flex justify-center mb-4">
                            <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 rotate-3 transition-transform hover:rotate-6">
                                <BookOpen className="text-white" size={28} />
                            </div>
                        </div>
                        <h2 className="text-4xl font-serif font-bold text-stone-900 dark:text-orange-50">Welcome back</h2>
                        <p className="mt-2 text-stone-600 dark:text-stone-400 font-medium">Please enter your details to sign in.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        {error && (
                            <div className="p-4 rounded-lg bg-red-50 text-red-600 text-sm border border-red-100 dark:bg-red-900/20 dark:border-red-900/30 dark:text-red-300">
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <Input
                                id="email"
                                type="email"
                                label="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="glass-input"
                            />

                            <div className="space-y-1">
                                <Input
                                    id="password"
                                    type="password"
                                    label="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="glass-input"
                                />
                                <div className="flex justify-end">
                                    <a href="#" className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>
                        </div>

                        <Button type="submit" className="glass-button w-full py-3 flex items-center justify-center gap-2 group" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign in'}
                            {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                        </Button>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-stone-300 dark:border-stone-700"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-orange-50 dark:bg-stone-900 text-stone-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <button type="button" className="flex items-center justify-center px-4 py-2 border border-stone-200 dark:border-stone-700/50 rounded-xl shadow-sm bg-white/50 dark:bg-stone-800/50 hover:bg-white/80 dark:hover:bg-stone-700/80 backdrop-blur-sm transition-all text-sm font-medium text-stone-700 dark:text-stone-200">
                                Google
                            </button>
                            <button type="button" className="flex items-center justify-center px-4 py-2 border border-stone-200 dark:border-stone-700/50 rounded-xl shadow-sm bg-white/50 dark:bg-stone-800/50 hover:bg-white/80 dark:hover:bg-stone-700/80 backdrop-blur-sm transition-all text-sm font-medium text-stone-700 dark:text-stone-200">
                                GitHub
                            </button>
                        </div>

                        <p className="text-center text-sm text-stone-600 dark:text-stone-400">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400">
                                Sign up for free
                            </Link>
                        </p>
                    </form>
                </div>
            </div>

            {/* Right Side - Image/Glass */}
            <div className="hidden lg:block w-1/2 relative">
                <div className="absolute inset-0 bg-stone-900/20 backdrop-blur-[1px] z-10"></div>
                <div className="absolute inset-0 flex items-center justify-center z-20 p-12">
                    <div className="glass p-8 rounded-2xl max-w-md text-center">
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            "The only way to do great work is to love what you do."
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 font-medium">— Steve Jobs</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
