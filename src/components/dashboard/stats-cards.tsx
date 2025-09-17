import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Flame, HeartPulse, Target } from "lucide-react";
import type { CalculationResults } from "@/lib/types";

interface StatsCardsProps {
  results: CalculationResults | null;
}

export function StatsCards({ results }: StatsCardsProps) {
  const stats = [
    {
      title: "Basal Metabolic Rate (BMR)",
      value: results?.bmr,
      description: "Calories your body burns at rest daily.",
      icon: HeartPulse,
      color: "text-blue-500",
    },
    {
      title: "Total Daily Energy Expenditure (TDEE)",
      value: results?.tdee,
      description: "Total calories you burn in a day.",
      icon: Flame,
      color: "text-orange-500",
    },
    {
      title: "Target Daily Calories",
      value: results?.targetCalories,
      description: "Your daily goal to meet your target.",
      icon: Target,
      color: "text-primary",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {stat.value ? Math.round(stat.value).toLocaleString() : "..."}
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
