// All calculations are based on metric units (kg, cm)

// Activity level multipliers
const activityLevels = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

// Weight goal adjustments (calories per day)
const goalAdjustments = {
  "lose_1": -1100, // Aggressive weight loss
  "lose_0.5": -550, // Mild weight loss
  maintain: 0,
  "gain_0.25": 275, // Mild weight gain
  "gain_0.5": 550, // Aggressive weight gain
};

// Safety thresholds
const MIN_CALORIES_MALE = 1500;
const MIN_CALORIES_FEMALE = 1200;

/**
 * Calculates Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation.
 * @param weight - Weight in kg
 * @param height - Height in cm
 * @param age - Age in years
 * @param gender - 'male' or 'female'
 * @returns BMR in calories per day
 */
export function calculateBMR(weight: number, height: number, age: number, gender: 'male' | 'female'): number {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

/**
 * Calculates Total Daily Energy Expenditure (TDEE).
 * @param bmr - Basal Metabolic Rate
 * @param activityLevel - User's activity level
 * @returns TDEE in calories per day
 */
export function calculateTDEE(bmr: number, activityLevel: keyof typeof activityLevels): number {
  return bmr * activityLevels[activityLevel];
}

/**
 * Calculates the target daily calorie intake based on the user's goal.
 * @param tdee - Total Daily Energy Expenditure
 * @param goal - User's weight goal
 * @param gender - 'male' or 'female'
 * @returns Target daily calories, adjusted for safety limits
 */
export function calculateTargetCalories(tdee: number, goal: keyof typeof goalAdjustments, gender: 'male' | 'female'): number {
  const rawTarget = tdee + goalAdjustments[goal];
  const safetyMinimum = gender === 'male' ? MIN_CALORIES_MALE : MIN_CALORIES_FEMALE;

  if (rawTarget < safetyMinimum) {
    return safetyMinimum;
  }
  
  return rawTarget;
}
