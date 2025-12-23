import Image from "next/image";
import { hackathons, users as allUsers } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProfileCard from "@/components/ProfileCard";
import { Calendar, Clock, Info, Users, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function HackathonDetailsPage({ params }: { params: { id: string } }) {
  const hackathon = hackathons.find((h) => h.id === params.id);

  if (!hackathon) {
    notFound();
  }

  const participants = allUsers
    .filter((user) => hackathon.participants.includes(user.id))
    .sort((a, b) => (b.isPremium ? 1 : 0) - (a.isPremium ? 1 : 0));

  return (
    <div className="bg-muted/30">
        <div className="relative h-64 w-full">
            <Image
                src={hackathon.imageUrl}
                alt={hackathon.name}
                fill
                className="object-cover"
                data-ai-hint="technology event banner"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
                <h1 className="text-4xl font-bold text-white">{hackathon.name}</h1>
            </div>
        </div>

        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                     <Tabs defaultValue="teammates">
                        <div className="flex justify-between items-center mb-4">
                            <TabsList>
                                <TabsTrigger value="teammates">Find Teammates</TabsTrigger>
                                <TabsTrigger value="teams">Find Teams</TabsTrigger>
                            </TabsList>
                            <div className="relative w-full max-w-xs">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search by skill..." className="pl-10" />
                            </div>
                        </div>

                        <TabsContent value="teammates">
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {participants.map((user) => (
                                    <ProfileCard key={user.id} user={user} />
                                ))}
                            </div>
                        </TabsContent>
                        <TabsContent value="teams">
                            <Card>
                                <CardContent className="pt-6 text-center">
                                    <h3 className="text-lg font-semibold">Coming Soon!</h3>
                                    <p className="text-muted-foreground">Team browsing functionality is under development.</p>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
                <div className="space-y-6">
                    <Card>
                        <CardContent className="pt-6">
                             <h3 className="text-lg font-semibold flex items-center mb-4"><Info className="h-5 w-5 mr-2 text-primary" />About</h3>
                             <p className="text-muted-foreground">{hackathon.description}</p>
                             <div className="mt-4 space-y-2">
                                <div className="flex items-center text-sm">
                                    <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>{new Date(hackathon.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>{hackathon.duration}</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>{hackathon.participants.length} participants</span>
                                </div>
                             </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  );
}
