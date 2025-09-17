'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting workouts based on calorie expenditure goals and selected muscle groups.
 *
 * - suggestWorkoutsForCalorieExpenditure - A function that suggests workouts based on input parameters.
 * - SuggestWorkoutsInput - The input type for the suggestWorkoutsForCalorieExpenditure function.
 * - SuggestWorkoutsOutput - The return type for the suggestWorkoutsForCalorieExpenditure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestWorkoutsInputSchema = z.object({
  calorieExpenditureGoal: z
    .number()
    .describe('The desired calorie expenditure from the workout.'),
  muscleGroups: z
    .array(z.string())
    .describe('The muscle groups to focus on during the workout.'),
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The fitness level of the user.'),
});
export type SuggestWorkoutsInput = z.infer<typeof SuggestWorkoutsInputSchema>;

const SuggestWorkoutsOutputSchema = z.object({
  workoutSuggestions: z
    .array(z.string())
    .describe('A list of workout suggestions that match the criteria.'),
});
export type SuggestWorkoutsOutput = z.infer<typeof SuggestWorkoutsOutputSchema>;

export async function suggestWorkoutsForCalorieExpenditure(
  input: SuggestWorkoutsInput
): Promise<SuggestWorkoutsOutput> {
  return suggestWorkoutsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestWorkoutsPrompt',
  input: {schema: SuggestWorkoutsInputSchema},
  output: {schema: SuggestWorkoutsOutputSchema},
  prompt: `Suggest workouts that help the user expend approximately {{{calorieExpenditureGoal}}} calories and focus on the following muscle groups: {{{muscleGroups}}}. The user's fitness level is {{{fitnessLevel}}}.  Provide a list of workout suggestions.  Do not suggest workouts that are unsafe for the specified fitness level.`,
});

const suggestWorkoutsFlow = ai.defineFlow(
  {
    name: 'suggestWorkoutsFlow',
    inputSchema: SuggestWorkoutsInputSchema,
    outputSchema: SuggestWorkoutsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
