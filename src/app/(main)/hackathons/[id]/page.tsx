import Image from "next/image";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, Info, Users, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

// Note: This page will be connected to Firestore later.
// For now, we show a placeholder structure.

export default function HackathonDetailsPage({ params }: { params: { id: string } }) {

  return (
    <div className="bg-muted/30">
        <div className="relative h-64 w-full">
            <Image
                src={"https://picsum.photos/seed/tech-event/1200/400"}
                alt={"Hackathon Banner"}
                fill
                className="object-cover"
                data-ai-hint="technology event banner"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
                <h1 className="text-4xl font-bold text-white">Hackathon Details</h1>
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
                           <Card>
                                <CardContent className="pt-6 text-center">
                                    <h3 className="text-lg font-semibold">Connect to see participants</h3>
                                    <p className="text-muted-foreground">User profiles will be shown here soon.</p>
                                </CardContent>
                            </Card>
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
                             <p className="text-muted-foreground">Details about this hackathon will be loaded from the database.</p>
                             <div className="mt-4 space-y-2">
                                <div className="flex items-center text-sm">
                                    <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Date will be shown here.</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Duration will be shown here.</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Participant count will be shown here.</span>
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
