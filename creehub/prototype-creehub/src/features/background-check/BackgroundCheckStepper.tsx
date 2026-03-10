import { cn } from "@/lib/utils"

interface Step {
  id: number
  label: string
}

interface BackgroundCheckStepperProps {
  steps: Step[]
  currentStep: number
}

export function BackgroundCheckStepper({ steps, currentStep }: BackgroundCheckStepperProps) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, i) => (
        <div key={step.id} className="flex items-center">
          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium",
              i < currentStep && "bg-[var(--primary)] text-[var(--primary-foreground)]",
              i === currentStep && "border-2 border-[var(--primary)] bg-[var(--background)]",
              i > currentStep && "bg-[var(--muted)] text-[var(--muted-foreground)]"
            )}
          >
            {i < currentStep ? "✓" : step.id}
          </div>
          <span
            className={cn(
              "ml-2 text-sm",
              i <= currentStep ? "text-[var(--foreground)]" : "text-[var(--muted-foreground)]"
            )}
          >
            {step.label}
          </span>
          {i < steps.length - 1 && (
            <div className="mx-4 h-px w-8 bg-[var(--border)]" />
          )}
        </div>
      ))}
    </div>
  )
}
