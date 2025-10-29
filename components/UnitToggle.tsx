import React from 'react';

interface UnitToggleProps {
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
}

export const UnitToggle: React.FC<UnitToggleProps> = ({ options, value, onChange }) => {
    return (
        <div className="flex bg-slate-200 dark:bg-slate-700 rounded-md p-0.5">
            {options.map(option => (
                <button
                    key={option.value}
                    type="button"
                    onClick={() => onChange(option.value)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-200 ${
                        value === option.value
                            ? 'bg-cyan-600 text-white'
                            : 'bg-transparent text-slate-500 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
                    }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};