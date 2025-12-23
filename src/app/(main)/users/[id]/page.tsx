import { notFound } from "next/navigation";
import Image from "next/image";
import { currentUser, users, connections } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Calendar, Check, Github, Link as LinkIcon, Mail, MessageSquare, Star, UserPlus, Video } from "lucide-react";

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const user = users.find((u) => u.id === params.id);

  if (!user) {
    notFound();
  }

  const connection = connections.find(c => 
    (c.userId1 === currentUser.id && c.userId2 === user.id) || 
    (c.userId2 === currentUser.id && c.userId1 === user.id)
  );

  const connectionStatus = connection ? connection.status : 'none';

  const ActionButton = () => {
    switch(connectionStatus) {
        case 'accepted':
            return (
                <div className="flex gap-2">
                    <Button><MessageSquare className="mr-2 h-4 w-4"/> Message</Button>
                    <Button variant="outline"><Video className="mr-2 h-4 w-4"/> Schedule Meeting</Button>
                </div>
            );
        case 'pending':
            return <Button disabled><Check className="mr-2 h-4 w-4"/> Request Sent</Button>
        default:
            return <Button><UserPlus className="mr-2 h-4 w-4"/> Connect</Button>
    }
  }

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left column for profile picture and basic info */}
        <div className="md:col-span-1 flex flex-col items-center">
          <Avatar className="h-40 w-40 mb-4 border-4 border-primary/20">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback className="text-4xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
                {user.name}
                {user.isPremium && <Star className="h-6 w-6 text-accent fill-accent" title="Premium Member"/>}
            </h1>
            <p className="text-muted-foreground">{user.college} - {user.year}</p>
          </div>
          <div className="mt-6 w-full text-center">
            <ActionButton />
          </div>
          <div className="mt-6 w-full space-y-2 text-sm">
            {user.github && (
                 <a href={user.github} target="_blank" rel="noopener noreferrer" className="flex items-center text-muted-foreground hover:text-primary">
                    <Github className="mr-2 h-4 w-4"/>
                    <span>GitHub</span>
                </a>
            )}
            {user.portfolio && (
                 <a href={user.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center text-muted-foreground hover:text-primary">
                    <LinkIcon className="mr-2 h-4 w-4"/>
                    <span>Portfolio</span>
                </a>
            )}
             <div className="flex items-center text-muted-foreground">
                <Mail className="mr-2 h-4 w-4"/>
                <span>{user.email}</span>
            </div>
          </div>
        </div>

        {/* Right column for detailed info */}
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Briefcase className="mr-2 h-5 w-5 text-primary" />Skills & Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <span className="font-semibold">Experience Level: </span>
                <Badge variant="secondary">{user.experience}</Badge>
              </div>
              <div>
                <p className="font-semibold mb-2">Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map(skill => (
                    <Badge key={skill.name} variant={skill.highlighted ? 'default' : 'outline'}>
                        {skill.highlighted && <Star className="mr-1 h-3 w-3 fill-current"/>}
                        {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Calendar className="mr-2 h-5 w-5 text-primary"/>Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{user.availability}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
