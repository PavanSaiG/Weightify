import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export function HealthDisclaimer() {
  return (
    <Alert>
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Health & Safety Disclaimer</AlertTitle>
      <AlertDescription>
        Weightify provides personalized suggestions based on established formulas and AI. However, it is not a substitute for professional medical advice. Always consult with a doctor or registered dietitian before starting any new diet or fitness program. The safe weight loss/gain limits and minimum calorie intakes are enforced for your safety.
      </AlertDescription>
    </Alert>
  );
}
