export interface TipContent {
  id: number;
  content: string;
}

export const TIPS: TipContent[] = [
    { 
      id: 1, 
      content: "Your TDEE is an estimate! Listen to your body and adjust your calories based on your weekly weight changes for the best results." 
    },
    { 
      id: 2, 
      content: "Consistency beats perfection. Don't worry about hitting your calorie and macro targets exactly every day. Aim for a weekly average to see progress." 
    },
    { 
      id: 3, 
      content: "Aim for 8,000-12,000 steps daily! This simple activity, known as NEAT (Non-Exercise Activity Thermogenesis), significantly boosts your daily calorie burn." 
    },
    { 
      id: 4, 
      content: "Protein is key for muscle repair and satiety. A higher protein intake can help you feel fuller for longer, which is especially helpful when in a calorie deficit." 
    },
    { 
      id: 5, 
      content: "Don't fear carbs or fats! Both are essential for energy, hormone production, and overall health. It's about finding a balance that works for you within your total calorie goal." 
    },
    { 
      id: 6, 
      content: "Calorie tracking apps provide estimates, just like this calculator. Use them as a guide to learn about portion sizes, not as a strict rulebook." 
    }
];
