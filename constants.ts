import { ActivityLevel, Gender } from './types';

export const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
    [ActivityLevel.Sedentary]: 1.2,
    [ActivityLevel.Lightly]: 1.375,
    [ActivityLevel.Moderately]: 1.55,
    [ActivityLevel.Very]: 1.725,
    [ActivityLevel.Extra]: 1.9,
};

export const GENDER_OPTIONS = [
    { value: Gender.Male, label: 'Male' },
    { value: Gender.Female, label: 'Female' },
];

export const ACTIVITY_OPTIONS = [
    { value: ActivityLevel.Sedentary, label: 'Sedentary (little or no exercise)' },
    { value: ActivityLevel.Lightly, label: 'Lightly active (1–3 days/week)' },
    { value: ActivityLevel.Moderately, label: 'Moderately active (3–5 days/week)' },
    { value: ActivityLevel.Very, label: 'Very active (6–7 days/week)' },
    { value: ActivityLevel.Extra, label: 'Extra active (very hard exercise/physical job)' },
];
