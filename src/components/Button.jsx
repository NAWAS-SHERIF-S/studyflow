import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, className, variant = 'primary', ...props }) => {
    const baseStyles = 'px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-orange-600/90 hover:bg-orange-700/90 text-white shadow-lg shadow-orange-500/20 backdrop-blur-sm border border-orange-500/50',
        secondary: 'bg-white/50 text-stone-900 hover:bg-white/70 dark:bg-stone-800/50 dark:text-orange-50 dark:hover:bg-stone-800/70 border border-stone-200/50 dark:border-stone-700/50 shadow-sm backdrop-blur-sm',
        outline: 'border border-stone-300/50 text-stone-700 dark:text-stone-300 hover:bg-stone-100/20 focus:ring-orange-500 dark:border-stone-600/50',
        danger: 'bg-red-600/90 text-white hover:bg-red-700/90 shadow-lg shadow-red-500/20 backdrop-blur-sm',
    };
    return (
        <button
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
