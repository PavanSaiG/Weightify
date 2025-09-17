"use client";

import { useState } from "react";
import { CalorieCalculator } from "@/components/dashboard/calorie-calculator";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { WeightProgressChart } from "@/components/dashboard/weight-progress-chart";
import { RecipeSuggestions } from "@/components/dashboard/recipe-suggestions";
import { WorkoutPlanner } from "@/components/dashboard/workout-planner";
import { HealthDisclaimer } from "@/components/dashboard/health-disclaimer";
import type { CalculationResults } from "@/lib/types";

export default function DashboardPage() {
  const [calculationResults, setCalculationResults] = useState<CalculationResults | null>(null);

  const handleCalculated = (results: CalculationResults) => {
    setCalculationResults(results);
  };

  return (
    <div className="space-y-6">
      <CalorieCalculator onCalculated={handleCalculated} />
      <StatsCards results={calculationResults} />
      <WeightProgressChart />
      <div className="grid gap-6 lg:grid-cols-2">
        <RecipeSuggestions targetCalories={calculationResults?.targetCalories ?? null} />
        <WorkoutPlanner />
      </div>
      <HealthDisclaimer />
    </div>
  );
}
