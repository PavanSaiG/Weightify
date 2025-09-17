"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Dumbbell, Check } from "lucide-react";
import {
  suggestWorkoutsForCalorieExpenditure,
  type SuggestWorkoutsOutput,
  type SuggestWorkoutsInput,
} from "@/ai/flows/suggest-workouts-for-calorie-expenditure";

const formSchema = z.object({
  calorieExpenditureGoal: z.coerce.number().min(50, "Goal must be at least 50 kcal.").max(2000),
  muscleGroups: z.string().min(1, "Please specify muscle groups."),
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"]),
});

export function WorkoutPlanner() {
  const [workouts, setWorkouts] = useState<SuggestWorkoutsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      calorieExpenditureGoal: 300,
      muscleGroups: "Full Body",
      fitnessLevel: "beginner",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setWorkouts(null);

    const input: SuggestWorkoutsInput = {
      ...values,
      muscleGroups: values.muscleGroups.split(",").map(s => s.trim()),
    };

    try {
      const result = await suggestWorkoutsForCalorieExpenditure(input);
      setWorkouts(result);
    } catch (e) {
      console.error(e);
      setError("Sorry, we couldn't generate workouts at this time. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <Dumbbell className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">AI Workout Planner</CardTitle>
        </div>
        <CardDescription>
          Find exercises to meet your calorie expenditure goals.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="calorieExpenditureGoal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Calorie Goal (kcal)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 300" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fitnessLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fitness Level</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            </div>
            <FormField
              control={form.control}
              name="muscleGroups"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Muscle Groups</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Legs, Core, Full Body"
                      {...field}
                    />
                  </FormControl>
                   <p className="text-xs text-muted-foreground">Separate groups with a comma.</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Suggest Workouts
            </Button>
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
                <p className="text-muted-foreground">Planning your workout...</p>
             </div>
          )}
          {workouts && workouts.workoutSuggestions.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Your Suggested Workout Plan:</h3>
              <ul className="space-y-2">
                {workouts.workoutSuggestions.map((workout, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                    <span>{workout}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
