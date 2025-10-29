import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...props }) => {
    return (
        <div>
            {label && <label htmlFor={props.name} className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{label}</label>}
            <input
                {...props}
                className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors duration-200"
            />
        </div>
    );
};