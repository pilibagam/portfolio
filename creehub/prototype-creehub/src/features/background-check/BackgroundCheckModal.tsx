import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BackgroundCheckStepper } from "./BackgroundCheckStepper"
import type { Company } from "@/data/types"
import type { BackgroundCheckReport } from "@/data/types"

interface BackgroundCheckModalProps {
  open: boolean
  onClose: () => void
  prefilledCompany?: Company
  onComplete: (report: BackgroundCheckReport) => void
}

const STEPS = [
  { id: 1, label: "Company info" },
  { id: 2, label: "Analysis" },
  { id: 3, label: "HubSpot" },
]

export function BackgroundCheckModal({
  open,
  onClose,
  prefilledCompany,
  onComplete,
}: BackgroundCheckModalProps) {
  const [step, setStep] = useState(1)
  const [companyName, setCompanyName] = useState(prefilledCompany?.name ?? "")
  const [website, setWebsite] = useState(prefilledCompany?.website ?? "")

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
    else {
      const report: BackgroundCheckReport = {
        id: `bc-${Date.now()}`,
        companyName,
        website,
        createdAt: new Date().toISOString().slice(0, 10),
        riskFlags: Math.random() > 0.7 ? ["Minor compliance note"] : [],
        esgScore: 65 + Math.floor(Math.random() * 25),
        sentiment: "Positive",
        confidence: 85,
        hubspotFound: Math.random() > 0.3,
      }
      onComplete(report)
      onClose()
      setStep(1)
    }
  }

  const handleClose = () => {
    onClose()
    setStep(1)
    setCompanyName(prefilledCompany?.name ?? "")
    setWebsite(prefilledCompany?.website ?? "")
  }

  return (
    <Dialog open={open} onOpenChange={open => !open && handleClose()}>
      <DialogContent onClose={handleClose}>
        <DialogHeader>
          <DialogTitle>Background Check</DialogTitle>
          <DialogDescription>
            Run a background check on a company
          </DialogDescription>
        </DialogHeader>
        <BackgroundCheckStepper steps={STEPS} currentStep={step} />
        <div className="py-4">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="company">Company name</Label>
                <Input
                  id="company"
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                  placeholder="Company name"
                />
              </div>
              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={website}
                  onChange={e => setWebsite(e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--muted-foreground)]">
                Simulating analysis...
              </p>
              <div className="rounded-lg border border-[var(--border)] p-4 space-y-2">
                <p><strong>Risk flags:</strong> None</p>
                <p><strong>ESG score:</strong> 78</p>
                <p><strong>Sentiment:</strong> Positive</p>
                <p><strong>Confidence:</strong> 87%</p>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-sm">
                HubSpot integration: {Math.random() > 0.3 ? "Record found" : "No record – create new?"}
              </p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>Cancel</Button>
          <Button onClick={handleNext}>
            {step < 3 ? "Next" : "Complete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
