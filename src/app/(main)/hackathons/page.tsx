import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";


export default function HackathonsPage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Find a Hackathon</h1>
          <p className="text-muted-foreground mt-1">
            Discover upcoming events to join and build with a team.
          </p>
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search hackathons..." className="pl-10" />
        </div>
      </div>
      <Card>
        <CardContent className="pt-6 text-center">
            <h3 className="text-lg font-semibold">Coming Soon</h3>
            <p className="text-muted-foreground">Hackathons from your college will be listed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
