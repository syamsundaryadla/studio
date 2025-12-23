import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

type Skill = {
    name: string;
    highlighted?: boolean;
};

type User = {
    id: string;
    name: string;
    college: string;
    avatarUrl: string;
    skills: Skill[];
    experience: 'Beginner' | 'Intermediate' | 'Advanced';
    isPremium: boolean;
};

type ProfileCardProps = {
  user: User;
};

export default function ProfileCard({ user }: ProfileCardProps) {
  const topSkills = user.skills.slice(0, 3);
  return (
    <Card className="flex flex-col text-center items-center p-6 transition-all hover:shadow-md">
      {user.isPremium && <Star className="absolute top-3 right-3 h-5 w-5 text-accent fill-accent" />}
      <Avatar className="w-24 h-24 mb-4">
        <AvatarImage src={user.avatarUrl} alt={user.name} />
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <CardHeader className="p-0 mb-2">
        <CardTitle className="text-xl">{user.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{user.college}</p>
      </CardHeader>
      <CardContent className="p-0 mb-4 flex-grow">
        <Badge variant="secondary" className="mb-4">{user.experience}</Badge>
        <div className="flex flex-wrap justify-center gap-2">
          {topSkills.map((skill) => (
            <Badge key={skill.name} variant={skill.highlighted ? "default" : "outline"}>
              {skill.name}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-0 w-full">
        <Button asChild className="w-full">
          <Link href={`/users/${user.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
