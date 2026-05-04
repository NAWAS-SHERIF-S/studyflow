import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = ({ label, error, className, id, ...props }) => {
    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={twMerge(
                    'glass-input px-3 py-2 rounded-lg outline-none transition-all placeholder:text-stone-400 dark:placeholder:text-stone-500 text-stone-900 dark:text-orange-50 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/50',
                    error && 'border-red-500/50 focus:border-red-500',
                    className
                )}
                {...props}
            />
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
};

export default Input;
