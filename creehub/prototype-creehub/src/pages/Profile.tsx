import { PageHeader } from "@/components/layout/PageHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { format } from "date-fns"
import type { AppData } from "@/data/types"

interface ProfileProps {
  data: AppData
}

export function Profile({ data }: ProfileProps) {
  const currentUser = data.users[0]

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Your account and settings" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Overview</h3>
            <div className="space-y-2">
              <p><span className="text-[var(--muted-foreground)]">Name:</span> {currentUser?.name}</p>
              <p><span className="text-[var(--muted-foreground)]">Email:</span> {currentUser?.email}</p>
              <p><span className="text-[var(--muted-foreground)]">Role:</span> {currentUser?.role}</p>
              <p><span className="text-[var(--muted-foreground)]">Last login:</span> {currentUser && format(new Date(currentUser.lastLogin), "MMM d, yyyy")}</p>
            </div>
            <Button variant="outline" size="sm" className="mt-4">Edit profile</Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Rights</h3>
            <div className="flex flex-wrap gap-2">
              {currentUser?.rights.map(r => (
                <Badge key={r} variant="secondary">{r}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Certifications (Academy)</h3>
          <p className="text-sm text-[var(--muted-foreground)]">
            No certificates yet. Complete Academy paths to earn certifications.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Recent activity</h3>
          <div className="space-y-2">
            {data.activityEvents.slice(0, 5).map(ev => (
              <div key={ev.id} className="text-sm">
                {ev.label} · {format(new Date(ev.timestamp), "MMM d")}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="notifications">Email notifications</Label>
              <Switch id="notifications" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="security">Two-factor authentication</Label>
              <Switch id="security" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
