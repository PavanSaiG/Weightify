'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting recipes based on user calorie goals and dietary preferences.
 *
 * - suggestRecipesForCalorieGoals - A function that suggests recipes based on calorie goals and dietary restrictions.
 * - SuggestRecipesInput - The input type for the suggestRecipesForCalorieGoals function.
 * - SuggestRecipesOutput - The return type for the suggestRecipesForCalorieGoals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRecipesInputSchema = z.object({
  calorieGoal: z.number().describe('The daily calorie goal.'),
  dietaryPreferences: z.string().describe('The dietary preferences of the user.'),
});
export type SuggestRecipesInput = z.infer<typeof SuggestRecipesInputSchema>;

const RecipeSchema = z.object({
  name: z.string().describe('The name of the recipe.'),
  ingredients: z.string().describe('The ingredients required for the recipe.'),
  instructions: z.string().describe('The instructions to prepare the recipe.'),
  calories: z.number().describe('The total calories in the recipe.'),
});

const SuggestRecipesOutputSchema = z.array(RecipeSchema).describe('An array of suggested recipes.');
export type SuggestRecipesOutput = z.infer<typeof SuggestRecipesOutputSchema>;

export async function suggestRecipesForCalorieGoals(input: SuggestRecipesInput): Promise<SuggestRecipesOutput> {
  return suggestRecipesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRecipesPrompt',
  input: {schema: SuggestRecipesInputSchema},
  output: {schema: SuggestRecipesOutputSchema},
  prompt: `You are a recipe suggestion bot. You will be provided with a calorie goal and dietary preferences, and you will respond with a list of recipes.

Calorie Goal: {{{calorieGoal}}}
Dietary Preferences: {{{dietaryPreferences}}}

Respond with a JSON array of recipes formatted as follows:
[{
  "name": "Recipe Name",
  "ingredients": "List of ingredients",
  "instructions": "Instructions to prepare the recipe",
  "calories": "Total calories in the recipe"
}]`,
});

const suggestRecipesFlow = ai.defineFlow(
  {
    name: 'suggestRecipesFlow',
    inputSchema: SuggestRecipesInputSchema,
    outputSchema: SuggestRecipesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
