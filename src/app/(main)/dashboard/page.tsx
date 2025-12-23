import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { currentUser, users, hackathons, connections } from "@/lib/data";
import { User, Hackathon } from "@/lib/types";
import { Check, X, ArrowRight } from "lucide-react";
import HackathonCard from "@/components/HackathonCard";

export default function DashboardPage() {
  const pendingConnections = connections.filter(
    (c) => (c.userId2 === currentUser.id || c.userId1 === currentUser.id) && c.status === "pending"
  );
  const recommendedUsers = users.filter(
    (u) => u.id !== currentUser.id && !connections.some(c => (c.userId1 === currentUser.id && c.userId2 === u.id) || (c.userId2 === currentUser.id && c.userId1 === u.id))
  ).slice(0, 4);

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Welcome back, {currentUser.name.split(' ')[0]}!</h1>
      <p className="text-muted-foreground mb-8">Let's build something amazing together.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Connection Requests */}
          {pendingConnections.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Connection Requests</CardTitle>
                <CardDescription>
                  People who want to connect with you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingConnections.map((conn) => {
                    const otherUserId = conn.userId1 === currentUser.id ? conn.userId2 : conn.userId1;
                    const otherUser = users.find((u) => u.id === otherUserId);
                    if (!otherUser) return null;
                    return (
                      <div key={otherUser.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={otherUser.avatarUrl} />
                            <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <Link href={`/users/${otherUser.id}`} className="font-semibold hover:underline">{otherUser.name}</Link>
                            <p className="text-sm text-muted-foreground">{otherUser.college}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="icon" variant="outline" className="text-green-500 hover:bg-green-500/10 hover:text-green-600">
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="outline" className="text-red-500 hover:bg-red-500/10 hover:text-red-600">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recommended Teammates */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Teammates</CardTitle>
              <CardDescription>
                Find talented individuals to team up with.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {recommendedUsers.map((user) => (
                        <div key={user.id} className="p-4 border rounded-lg flex flex-col items-center text-center">
                            <Avatar className="h-16 w-16 mb-2">
                                <AvatarImage src={user.avatarUrl} />
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-muted-foreground mb-2">{user.experience} Developer</p>
                            <Button variant="outline" asChild>
                                <Link href={`/users/${user.id}`}>View Profile</Link>
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-lg">Upcoming Hackathons</CardTitle>
                    <Link href="/hackathons" className="text-sm text-primary hover:underline flex items-center">
                        View all <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                </CardHeader>
                <CardContent>
                   <div className="space-y-4">
                        {hackathons.slice(0, 2).map(hackathon => (
                           <div key={hackathon.id} className="flex items-start gap-4 p-2 rounded-lg hover:bg-muted">
                                <img src={hackathon.imageUrl} alt={hackathon.name} className="w-16 h-16 object-cover rounded-md" />
                                <div>
                                    <Link href={`/hackathons/${hackathon.id}`} className="font-semibold hover:underline">{hackathon.name}</Link>
                                    <p className="text-sm text-muted-foreground">{new Date(hackathon.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
                                </div>
                           </div>
                        ))}
                   </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
