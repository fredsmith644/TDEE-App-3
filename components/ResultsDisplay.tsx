import React, { useState } from 'react';
import { ResultsData } from '../types';

interface ResultsDisplayProps {
    results: ResultsData | null;
}

const ResultCard: React.FC<{ title: string; value: number | string; unit: string; color: string }> = ({ title, value, unit, color }) => (
    <div className={`p-4 rounded-lg ${color}`}>
        <p className="text-sm text-white/80 font-medium">{title}</p>
        <p className="text-3xl font-bold text-white">
            {value} <span className="text-lg font-medium">{unit}</span>
        </p>
    </div>
);

const GoalBar: React.FC<{ label: string; value: number; tdee: number; color: string }> = ({ label, value, tdee, color }) => {
    const percentage = tdee > 0 ? (value / tdee) * 100 : 0;
    const gainPercentage = tdee > 0 ? ((value - tdee) / 500) * 100 : 0;
    
    let displayPercentage;
    if (label.includes('Gain')) {
        // For gain, the "full" bar is the delta from TDEE, not TDEE itself. Cap at 100%.
        displayPercentage = Math.max(0, Math.min(100, gainPercentage));
    } else {
        displayPercentage = Math.max(0, Math.min(100, percentage));
    }
    
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-600 dark:text-slate-300">{label}</span>
                <span className="font-bold text-slate-800 dark:text-white">{value.toLocaleString()} kcal</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                <div className={`${color} h-2.5 rounded-full`} style={{ width: `${displayPercentage}%` }}></div>
            </div>
        </div>
    );
};

const MacroDisplay: React.FC<{ macros: ResultsData['macros'] }> = ({ macros }) => {
    const [selectedGoal, setSelectedGoal] = useState<'maintenance' | 'loss' | 'gain'>('maintenance');

    const goals = [
        { key: 'loss', label: 'Weight Loss', color: 'bg-blue-500' },
        { key: 'maintenance', label: 'Maintenance', color: 'bg-green-500' },
        { key: 'gain', label: 'Weight Gain', color: 'bg-orange-500' },
    ] as const;

    const currentMacros = macros[selectedGoal];

    return (
        <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">Suggested Macros (g/day)</h3>
            <div className="flex justify-center space-x-1 sm:space-x-2 mb-4">
                {goals.map(goal => (
                    <button
                        key={goal.key}
                        onClick={() => setSelectedGoal(goal.key)}
                        className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-200 ${
                            selectedGoal === goal.key
                                ? `${goal.color} text-white shadow-sm`
                                : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-500'
                        }`}
                    >
                        {goal.label}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                <div className="bg-slate-200 dark:bg-slate-800 p-3 rounded-lg">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Protein (40%)</p>
                    <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{currentMacros.protein}g</p>
                </div>
                <div className="bg-slate-200 dark:bg-slate-800 p-3 rounded-lg">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Carbs (30%)</p>
                    <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{currentMacros.carbs}g</p>
                </div>
                <div className="bg-slate-200 dark:bg-slate-800 p-3 rounded-lg">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Fats (30%)</p>
                    <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{currentMacros.fat}g</p>
                </div>
            </div>
        </div>
    );
};

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
    if (!results) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-400 dark:text-slate-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <h3 className="text-xl font-semibold text-slate-600 dark:text-slate-300">Your Results Await</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Fill out the form and click "Calculate" to see your personalized results.</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col space-y-6">
            <h2 className="text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Your Estimated Daily Needs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <ResultCard title="🔥 Basal Metabolic Rate" value={results.bmr.toLocaleString()} unit="kcal/day" color="bg-sky-500" />
                 <ResultCard title="⚡️ Total Daily Energy" value={results.tdee.toLocaleString()} unit="kcal/day" color="bg-teal-500" />
            </div>

            <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">Calorie Goals</h3>
                <div className="space-y-4">
                    <GoalBar label="Weight Loss (-500)" value={results.goals.loss} tdee={results.tdee} color="bg-blue-500" />
                    <GoalBar label="Maintenance" value={results.goals.maintenance} tdee={results.tdee} color="bg-green-500" />
                    <GoalBar label="Weight Gain (+500)" value={results.goals.gain} tdee={results.tdee} color="bg-orange-500" />
                </div>
            </div>

            <MacroDisplay macros={results.macros} />

            <p className="text-xs text-slate-500 text-center pt-2">
                These are estimates. Your actual needs may vary. Consult a healthcare professional for personalized advice.
            </p>
        </div>
    );
};