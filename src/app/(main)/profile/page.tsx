'use client';
import { useUser } from "@/firebase";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Calendar, Edit, Github, Link as LinkIcon, Mail, Star, Loader2 } from "lucide-react";
// import HighlightSkillsClient from "@/components/ai/HighlightSkillsClient";

// This component will be updated with real data and functionality later.
const HighlightSkillsClient = () => null;

export default function MyProfilePage() {
  const { user, isUserLoading } = useUser();
  // const user = currentUser; // This will be replaced with live data.

  if (isUserLoading) {
    return <div className="flex items-center justify-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!user) {
    return <div className="flex items-center justify-center h-screen"><p>Please log in to view your profile.</p></div>;
  }

  // Placeholder data for demonstration until Firestore is connected
  const profileData = {
    name: user.displayName || 'Anonymous User',
    email: user.email,
    avatarUrl: user.photoURL,
    college: 'Your College',
    year: 'Your Year',
    isPremium: false,
    github: '',
    portfolio: '',
    experience: 'Not set',
    skills: [],
    availability: 'Not set'
  };


  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="relative mb-8">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <Button variant="outline" size="icon" className="absolute top-0 right-0">
          <Edit className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="md:col-span-1 flex flex-col items-center">
          <Avatar className="h-40 w-40 mb-4 border-4 border-primary/20">
            <AvatarImage src={profileData.avatarUrl || undefined} alt={profileData.name} />
            <AvatarFallback className="text-4xl">{profileData.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
              {profileData.name}
              {profileData.isPremium && <Star className="h-6 w-6 text-accent fill-accent" title="Premium Member"/>}
            </h1>
            <p className="text-muted-foreground">{profileData.college} - {profileData.year}</p>
          </div>
          <div className="mt-6 w-full space-y-2 text-sm">
            {profileData.github && (
              <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="flex items-center text-muted-foreground hover:text-primary">
                <Github className="mr-2 h-4 w-4"/>
                <span>GitHub</span>
              </a>
            )}
            {profileData.portfolio && (
              <a href={profileData.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center text-muted-foreground hover:text-primary">
                <LinkIcon className="mr-2 h-4 w-4"/>
                <span>Portfolio</span>
              </a>
            )}
            <div className="flex items-center text-muted-foreground">
              <Mail className="mr-2 h-4 w-4"/>
              <span>{profileData.email}</span>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Briefcase className="mr-2 h-5 w-5 text-primary" />Skills & Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <span className="font-semibold">Experience Level: </span>
                <Badge variant="secondary">{profileData.experience}</Badge>
              </div>
              <div>
                <p className="font-semibold mb-2">Skills:</p>
                 {profileData.skills.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                    {/* {profileData.skills.map(skill => (
                        <Badge key={skill.name} variant={skill.highlighted ? 'default' : 'outline'}>
                            {skill.highlighted && <Star className="mr-1 h-3 w-3 fill-current"/>}
                            {skill.name}
                        </Badge>
                    ))} */}
                    </div>
                 ) : (
                    <p className="text-muted-foreground">Update your profile to add skills.</p>
                 )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Calendar className="mr-2 h-5 w-5 text-primary"/>Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{profileData.availability}</p>
            </CardContent>
          </Card>

          {profileData.isPremium && (
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10">
                <CardHeader>
                    <CardTitle className="flex items-center"><Star className="mr-2 h-5 w-5 text-accent"/>AI-Powered Skill Highlighter</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Let our AI analyze your recent messages to suggest which skills to feature on your profile. This helps you stand out to the right people.</p>
                    <HighlightSkillsClient />
                </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
}
