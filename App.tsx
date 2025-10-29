import React, { useState, useCallback, useEffect } from 'react';
import { CalculatorForm } from './components/CalculatorForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { FormData, ResultsData, WeightUnit, HeightUnit, Gender, ActivityLevel } from './types';
import { ACTIVITY_FACTORS } from './constants';
import { TIPS, TipContent } from './tips';

const App: React.FC = () => {
    const initialFormData: FormData = {
        gender: Gender.Male,
        age: '25',
        weight: '180',
        heightFt: '5',
        heightIn: '10',
        heightCm: '178',
        activityLevel: ActivityLevel.Lightly,
    };

    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [weightUnit, setWeightUnit] = useState<WeightUnit>('lbs');
    const [heightUnit, setHeightUnit] = useState<HeightUnit>('ft');
    const [results, setResults] = useState<ResultsData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const [dismissedTips, setDismissedTips] = useState<number[]>([]);
    const [displayedTips, setDisplayedTips] = useState<TipContent[]>([]);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
    }, []);
    
    useEffect(() => {
        try {
            const savedDismissed = localStorage.getItem('dismissedTdeeTips');
            if (savedDismissed) {
                setDismissedTips(JSON.parse(savedDismissed));
            }
        } catch (e) {
            console.error("Failed to parse dismissed tips from localStorage", e);
            setDismissedTips([]);
        }
    }, []);

    useEffect(() => {
        const availableTips = TIPS.filter(tip => !dismissedTips.includes(tip.id));
        if (availableTips.length > 0) {
            const shuffled = [...availableTips].sort(() => 0.5 - Math.random());
            setDisplayedTips(shuffled.slice(0, 5));
        } else {
            setDisplayedTips([]);
        }
    }, [dismissedTips]);


    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }, []);

    const handleWeightUnitChange = useCallback((unit: WeightUnit) => {
        setWeightUnit(unit);
    }, []);

    const handleHeightUnitChange = useCallback((unit: HeightUnit) => {
        setHeightUnit(unit);
    }, []);
    
    const handleDismissTips = useCallback((tipIds: number[]) => {
        setDismissedTips(prev => {
            const newDismissed = [...new Set([...prev, ...tipIds])];
            localStorage.setItem('dismissedTdeeTips', JSON.stringify(newDismissed));
            return newDismissed;
        });
    }, []);

    const validateInputs = (): boolean => {
        const { age, weight, heightFt, heightIn, heightCm } = formData;
        if (
            !age || !weight || 
            (heightUnit === 'ft' && (!heightFt || !heightIn)) ||
            (heightUnit === 'cm' && !heightCm)
        ) {
            setError('Please fill in all fields.');
            return false;
        }
        const allPositive = [age, weight, heightFt, heightIn, heightCm].every(val => parseFloat(val) >= 0);
        if(!allPositive) {
            setError('All inputs must be positive numbers.');
            return false;
        }
        setError(null);
        return true;
    }

    const handleCalculate = useCallback(() => {
        if (!validateInputs()) {
            setResults(null);
            return;
        };

        const age = parseFloat(formData.age);
        
        let weightInKg: number;
        if (weightUnit === 'lbs') {
            weightInKg = parseFloat(formData.weight) / 2.20462;
        } else {
            weightInKg = parseFloat(formData.weight);
        }

        let heightInCm: number;
        if (heightUnit === 'ft') {
            const feet = parseFloat(formData.heightFt);
            const inches = parseFloat(formData.heightIn);
            heightInCm = (feet * 30.48) + (inches * 2.54);
        } else {
            heightInCm = parseFloat(formData.heightCm);
        }
        
        if(isNaN(age) || isNaN(weightInKg) || isNaN(heightInCm) || weightInKg <= 0 || heightInCm <= 0 || age <= 0) {
            setError("Invalid input values. Please check your numbers.");
            setResults(null);
            return;
        }

        let bmr: number;
        if (formData.gender === Gender.Male) {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * age + 5;
        } else {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * age - 161;
        }

        const tdee = bmr * ACTIVITY_FACTORS[formData.activityLevel];

        const goals = {
            loss: Math.round(tdee - 500),
            maintenance: Math.round(tdee),
            gain: Math.round(tdee + 500),
        };

        const calculateMacros = (calories: number) => {
            if (calories <= 0) return { protein: 0, carbs: 0, fat: 0 };
            const protein = Math.round((calories * 0.40) / 4);
            const carbs = Math.round((calories * 0.30) / 4);
            const fat = Math.round((calories * 0.30) / 9);
            return { protein, carbs, fat };
        };

        setResults({
            bmr: Math.round(bmr),
            tdee: Math.round(tdee),
            goals,
            macros: {
                loss: calculateMacros(goals.loss),
                maintenance: calculateMacros(goals.maintenance),
                gain: calculateMacros(goals.gain),
            }
        });
        setError(null);
    }, [formData, weightUnit, heightUnit]);

    const handleSaveStats = useCallback(() => {
        const dataToSave = {
            formData,
            weightUnit,
            heightUnit
        };
        localStorage.setItem('tdeeCalculatorStats', JSON.stringify(dataToSave));
        alert('Your stats have been saved!');
    }, [formData, weightUnit, heightUnit]);

    const handleLoadStats = useCallback(() => {
        const savedData = localStorage.getItem('tdeeCalculatorStats');
        if (savedData) {
            const { formData: savedFormData, weightUnit: savedWeightUnit, heightUnit: savedHeightUnit } = JSON.parse(savedData);
            setFormData(savedFormData);
            setWeightUnit(savedWeightUnit);
            setHeightUnit(savedHeightUnit);
            alert('Your stats have been loaded!');
        } else {
            alert('No saved stats found.');
        }
    }, []);
    
    useEffect(() => {
        if(results) {
            handleCalculate();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formData, weightUnit, heightUnit]);


    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col items-center p-4 sm:p-6 md:p-8">
            <header className="w-full max-w-6xl mx-auto text-center mb-8 relative">
                <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                    TDEE & Calorie Calculator
                </h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Estimate your daily calorie needs for weight loss, maintenance, or gain with science-backed calculations.
                </p>
                <button onClick={toggleTheme} className="absolute top-0 right-0 p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition" aria-label="Toggle theme">
                    {theme === 'light' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    )}
                </button>
            </header>
            
            <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                     <CalculatorForm
                        formData={formData}
                        weightUnit={weightUnit}
                        heightUnit={heightUnit}
                        onInputChange={handleInputChange}
                        onWeightUnitChange={handleWeightUnitChange}
                        onHeightUnitChange={handleHeightUnitChange}
                        onCalculate={handleCalculate}
                        onSaveStats={handleSaveStats}
                        onLoadStats={handleLoadStats}
                        tips={displayedTips}
                        onDismissTips={handleDismissTips}
                     />
                     {error && <p className="mt-4 text-center text-red-500 dark:text-red-400">{error}</p>}
                </div>

                <div className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <ResultsDisplay 
                        results={results} 
                    />
                </div>
            </main>

            <footer className="text-center mt-12 text-slate-500 text-sm w-full max-w-6xl mx-auto">
                <p>&copy; {new Date().getFullYear()} TDEE Calculator. All Rights Reserved.</p>
                <p className="mt-1">Built with React, TypeScript, and Tailwind CSS.</p>
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 max-w-2xl mx-auto">
                    <p className="font-bold text-lg text-slate-800 dark:text-slate-200">
                       If you want more in depth 1 on 1 nutritional and exercise guidance, email me for more info.
                    </p>
                    <a 
                        href="mailto:edgarh6446@gmail.com" 
                        className="mt-2 inline-block text-lg font-semibold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-500 transition-colors underline"
                    >
                        edgarh6446@gmail.com
                    </a>
                </div>
            </footer>
        </div>
    );
};

export default App;