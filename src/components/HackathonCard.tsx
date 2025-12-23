import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users } from "lucide-react";

type Hackathon = {
    id: string;
    name:string;
    date: string;
    duration: string;
    description: string;
    imageUrl: string;
    participants: string[]; // array of user ids
  };

type HackathonCardProps = {
  hackathon: Hackathon;
};

export default function HackathonCard({ hackathon }: HackathonCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <div className="relative h-40 w-full">
         <Image
          src={hackathon.imageUrl}
          alt={hackathon.name}
          fill
          className="object-cover"
          data-ai-hint="technology event"
        />
      </div>
      <CardHeader>
        <CardTitle>{hackathon.name}</CardTitle>
        <CardDescription className="line-clamp-2">{hackathon.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="mr-2 h-4 w-4" />
          <span>{new Date(hackathon.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground mt-2">
          <Clock className="mr-2 h-4 w-4" />
          <span>{hackathon.duration}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground mt-2">
          <Users className="mr-2 h-4 w-4" />
          <span>{hackathon.participants.length} participants</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/hackathons/${hackathon.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
