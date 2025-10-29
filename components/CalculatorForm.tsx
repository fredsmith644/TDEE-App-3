import React from 'react';
import { FormData, WeightUnit, HeightUnit } from '../types';
import { GENDER_OPTIONS, ACTIVITY_OPTIONS } from '../constants';
import { Input } from './Input';
import { Select } from './Select';
import { UnitToggle } from './UnitToggle';
import { Tip } from './Tip';
import { TipContent } from '../tips';

interface CalculatorFormProps {
    formData: FormData;
    weightUnit: WeightUnit;
    heightUnit: HeightUnit;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onWeightUnitChange: (unit: WeightUnit) => void;
    onHeightUnitChange: (unit: HeightUnit) => void;
    onCalculate: () => void;
    onSaveStats: () => void;
    onLoadStats: () => void;
    tips: TipContent[];
    onDismissTips: (ids: number[]) => void;
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
    formData,
    weightUnit,
    heightUnit,
    onInputChange,
    onWeightUnitChange,
    onHeightUnitChange,
    onCalculate,
    onSaveStats,
    onLoadStats,
    tips,
    onDismissTips,
}) => {
    return (
        <form onSubmit={(e) => { e.preventDefault(); onCalculate(); }} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select label="♀️♂️ Gender" name="gender" value={formData.gender} onChange={onInputChange} options={GENDER_OPTIONS} />
                <Input label="🎂 Age" type="number" name="age" value={formData.age} onChange={onInputChange} placeholder="Years" />
            </div>

            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">⚖️ Weight</label>
                    <UnitToggle
                        options={[{ value: 'lbs', label: 'lbs' }, { value: 'kg', label: 'kg' }]}
                        value={weightUnit}
                        onChange={(val) => onWeightUnitChange(val as WeightUnit)}
                    />
                </div>
                <Input type="number" name="weight" value={formData.weight} onChange={onInputChange} placeholder={`Weight in ${weightUnit}`} />
            </div>

            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">📏 Height</label>
                    <UnitToggle
                        options={[{ value: 'ft', label: 'ft/in' }, { value: 'cm', label: 'cm' }]}
                        value={heightUnit}
                        onChange={(val) => onHeightUnitChange(val as HeightUnit)}
                    />
                </div>
                {heightUnit === 'ft' ? (
                    <div className="grid grid-cols-2 gap-2">
                        <Input type="number" name="heightFt" value={formData.heightFt} onChange={onInputChange} placeholder="Feet" />
                        <Input type="number" name="heightIn" value={formData.heightIn} onChange={onInputChange} placeholder="Inches" />
                    </div>
                ) : (
                    <Input type="number" name="heightCm" value={formData.heightCm} onChange={onInputChange} placeholder="Centimeters" />
                )}
            </div>

            <Select
                label="🏋️‍♂️ Activity Level"
                name="activityLevel"
                value={formData.activityLevel}
                onChange={onInputChange}
                options={ACTIVITY_OPTIONS}
            />

            <Tip tips={tips} onDismiss={onDismissTips} />
            
            <div className="pt-2 space-y-3">
                 <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                    Calculate
                </button>
                <div className="grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        onClick={onSaveStats}
                        className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-600 dark:hover:bg-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Save My Stats
                    </button>
                    <button
                        type="button"
                        onClick={onLoadStats}
                        className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-600 dark:hover:bg-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Load My Stats
                    </button>
                </div>
            </div>
        </form>
    );
};