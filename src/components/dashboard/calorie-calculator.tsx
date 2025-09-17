"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormDescription,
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { calculateBMR, calculateTDEE, calculateTargetCalories } from "@/lib/calculator";
import { useState } from "react";
import type { CalculationResults } from "@/lib/types";

const formSchema = z.object({
  age: z.coerce.number().min(1, "Age is required").max(120),
  gender: z.enum(["male", "female"]),
  weight: z.coerce.number().min(1, "Weight is required"),
  height: z.coerce.number().min(1, "Height is required"),
  activityLevel: z.enum([
    "sedentary",
    "light",
    "moderate",
    "active",
    "veryActive",
  ]),
  goal: z.enum([
    "lose_1",
    "lose_0.5",
    "maintain",
    "gain_0.25",
    "gain_0.5",
  ]),
});

type FormValues = z.infer<typeof formSchema>;

interface CalorieCalculatorProps {
    onCalculated: (results: CalculationResults) => void;
}

export function CalorieCalculator({ onCalculated }: CalorieCalculatorProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: undefined,
      weight: undefined,
      height: undefined,
      gender: "male",
      activityLevel: "light",
      goal: "maintain",
    },
  });

  function onSubmit(values: FormValues) {
    const bmr = calculateBMR(values.weight, values.height, values.age, values.gender);
    const tdee = calculateTDEE(bmr, values.activityLevel);
    const targetCalories = calculateTargetCalories(tdee, values.goal, values.gender);
    onCalculated({ bmr, tdee, targetCalories });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Calorie &amp; Macro Calculator</CardTitle>
        <CardDescription>
          Fill in your details to calculate your daily needs. All calculations use metric units (kg, cm).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Age</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 30" {...field} value={field.value ?? ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gender</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="weight"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Weight (kg)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 70" {...field} value={field.value ?? ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="height"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Height (cm)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 175" {...field} value={field.value ?? ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="activityLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Activity Level</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select activity level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                      <SelectItem value="light">Lightly Active (light exercise/sports 1-3 days/week)</SelectItem>
                      <SelectItem value="moderate">Moderately Active (moderate exercise/sports 3-5 days/week)</SelectItem>
                      <SelectItem value="active">Very Active (hard exercise/sports 6-7 days a week)</SelectItem>
                      <SelectItem value="veryActive">Extra Active (very hard exercise/sports & physical job)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="goal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Weight Goal</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your goal" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="lose_1">Aggressive Weight Loss (1 kg/week)</SelectItem>
                      <SelectItem value="lose_0.5">Mild Weight Loss (0.5 kg/week)</SelectItem>
                      <SelectItem value="maintain">Maintain Weight</SelectItem>
                      <SelectItem value="gain_0.25">Mild Weight Gain (0.25 kg/week)</SelectItem>
                      <SelectItem value="gain_0.5">Aggressive Weight Gain (0.5 kg/week)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="md:col-span-2 lg:col-span-3 flex justify-end">
                <Button type="submit" size="lg">Calculate</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
