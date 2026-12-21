import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AlertSettings() {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Disclamer</AlertTitle>
      <AlertDescription>
        Once a action is performed, it cannot be reverted.
      </AlertDescription>
    </Alert>
  );
}
