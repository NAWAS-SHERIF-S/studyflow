import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className }) => {
    return (
        <div className={twMerge('glass-card overflow-hidden', className)}>
            {children}
        </div>
    );
};

export const CardHeader = ({ children, className }) => {
    return <div className={twMerge('p-6 border-b border-stone-200/50 dark:border-stone-700/50', className)}>{children}</div>;
};

export const CardTitle = ({ children, className }) => {
    return <h3 className={twMerge('text-lg font-semibold text-gray-900 dark:text-white', className)}>{children}</h3>;
};

export const CardContent = ({ children, className }) => {
    return <div className={twMerge('p-6', className)}>{children}</div>;
};
