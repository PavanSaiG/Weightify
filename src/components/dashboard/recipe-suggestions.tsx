"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, UtensilsCrossed } from "lucide-react";
import {
  suggestRecipesForCalorieGoals,
  type SuggestRecipesOutput,
  type SuggestRecipesInput,
} from "@/ai/flows/suggest-recipes-for-calorie-goals";

const formSchema = z.object({
  dietaryPreferences: z
    .string()
    .min(1, { message: "Please specify preferences." }),
});

interface RecipeSuggestionsProps {
  targetCalories: number | null;
}

export function RecipeSuggestions({ targetCalories }: RecipeSuggestionsProps) {
  const [recipes, setRecipes] = useState<SuggestRecipesOutput>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dietaryPreferences: "Anything, but I like high-protein meals.",
    },
  });
  
  const { watch, handleSubmit } = form;
  const dietaryPreferences = watch('dietaryPreferences');

  useEffect(() => {
    if (targetCalories) {
      setError(null);
    }
  }, [targetCalories, dietaryPreferences]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!targetCalories) {
      setError("Please calculate your calorie needs first.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setRecipes([]);

    const input: SuggestRecipesInput = {
      calorieGoal: targetCalories,
      dietaryPreferences: values.dietaryPreferences,
    };

    try {
      const result = await suggestRecipesForCalorieGoals(input);
      setRecipes(result);
    } catch (e) {
      console.error(e);
      setError("Sorry, we couldn't generate recipes at this time. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <UtensilsCrossed className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">AI Recipe Suggestions</CardTitle>
        </div>
        <CardDescription>
          Get meal ideas that fit your calorie goal.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="dietaryPreferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dietary Preferences or Restrictions</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., vegetarian, gluten-free, no nuts"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading || !targetCalories}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Suggest Recipes
            </Button>
            {!targetCalories && <p className="text-sm text-muted-foreground pt-2">Calculate your daily needs to enable suggestions.</p>}
          </form>
        </Form>
        <div className="mt-6">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {isLoading && (
             <div className="flex flex-col items-center justify-center text-center p-8 space-y-2">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Finding delicious recipes for you...</p>
             </div>
          )}
          {recipes.length > 0 && (
            <Accordion type="single" collapsible className="w-full">
              {recipes.map((recipe, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>
                    <div className="flex justify-between w-full pr-4">
                      <span>{recipe.name}</span>
                      <span className="text-muted-foreground font-normal">{Math.round(recipe.calories)} kcal</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 text-sm">
                      <div>
                        <h4 className="font-semibold mb-1">Ingredients</h4>
                        <p className="text-muted-foreground whitespace-pre-line">{recipe.ingredients}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Instructions</h4>
                        <p className="text-muted-foreground whitespace-pre-line">{recipe.instructions}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
