export enum Gender {
    Male = 'Male',
    Female = 'Female',
}

export enum ActivityLevel {
    Sedentary = 'Sedentary',
    Lightly = 'Lightly',
    Moderately = 'Moderately',
    Very = 'Very',
    Extra = 'Extra',
}

export type WeightUnit = 'lbs' | 'kg';
export type HeightUnit = 'ft' | 'cm';

export interface FormData {
    gender: Gender;
    age: string;
    weight: string;
    heightFt: string;
    heightIn: string;
    heightCm: string;
    activityLevel: ActivityLevel;
}

export interface MacroNutrients {
    protein: number;
    carbs: number;
    fat: number;
}

export interface ResultsData {
    bmr: number;
    tdee: number;
    goals: {
        loss: number;
        maintenance: number;
        gain: number;
    };
    macros: {
        loss: MacroNutrients;
        maintenance: MacroNutrients;
        gain: MacroNutrients;
    };
}