'use client';
import { useUser } from "@/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    // This should ideally be handled by a layout wrapper that redirects to login
    return (
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
            <p>Please log in to see your dashboard.</p>
        </div>
    )
  }

  const displayName = user.displayName || user.email?.split('@')[0];

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Welcome back, {displayName}!</h1>
      <p className="text-muted-foreground mb-8">Let's build something amazing together.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Your dashboard experience is being built. Soon you'll see connection requests, recommended teammates, and more.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Hackathons</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Hackathon listings will appear here once you're associated with a college.
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
