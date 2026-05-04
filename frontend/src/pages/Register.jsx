import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { BookOpen, Sparkles, ArrowRight } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        setLoading(true);

        try {
            if (name && email && password) {
                const result = await register(name, email, password);
                if (result.success) {
                    navigate('/dashboard');
                } else {
                    setError(result.error || 'Registration failed');
                }
            } else {
                setError('Please fill in all fields');
            }
        } catch (err) {
            setError('Failed to create account');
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
                                <Sparkles className="text-white" size={28} />
                            </div>
                        </div>
                        <h2 className="text-4xl font-serif font-bold text-stone-900 dark:text-orange-50">Create an account</h2>
                        <p className="mt-2 text-stone-600 dark:text-stone-400 font-medium">Start your journey to better grades today.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        {error && (
                            <div className="p-4 rounded-lg bg-red-50 text-red-600 text-sm border border-red-100 dark:bg-red-900/20 dark:border-red-900/30 dark:text-red-300">
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <Input
                                id="name"
                                type="text"
                                label="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="John Doe"
                                required
                                className="glass-input"
                            />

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

                            <Input
                                id="confirmPassword"
                                type="password"
                                label="Confirm Password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                className="glass-input"
                            />
                        </div>

                        <Button type="submit" className="glass-button w-full py-3 flex items-center justify-center gap-2 group" disabled={loading}>
                            {loading ? 'Creating account...' : 'Sign up'}
                            {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                        </Button>

                        <p className="text-center text-sm text-stone-600 dark:text-stone-400">
                            Already have an account?{' '}
                            <Link to="/login" className="font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400">
                                Log in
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
                            "Success is the sum of small efforts, repeated day in and day out."
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 font-medium">— Robert Collier</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
