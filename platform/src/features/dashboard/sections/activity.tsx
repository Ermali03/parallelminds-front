import { ActivityFeed } from "@/components/activity-feed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recentActivity } from "@/lib/activity";

export async function RecentActivity() {
  return (
    <Card className="h-full">
      <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
      <CardContent><ActivityFeed items={await recentActivity({ limit: 10 })} showClient /></CardContent>
    </Card>
  );
}
