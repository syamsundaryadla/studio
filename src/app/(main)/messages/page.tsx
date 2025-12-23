import { currentUser, users, messages, connections } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Video, User, Send, Star, AlertTriangle } from "lucide-react";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function MessagesPage() {
  const acceptedConnections = connections.filter(
    (c) => (c.userId1 === currentUser.id || c.userId2 === currentUser.id) && c.status === "accepted"
  );
  
  const conversationPartners = acceptedConnections.map(c => {
    const otherUserId = c.userId1 === currentUser.id ? c.userId2 : c.userId1;
    return users.find(u => u.id === otherUserId)!;
  }).filter(Boolean);

  const activePartner = conversationPartners[0];
  const activeMessages = messages.filter(m => 
    (m.senderId === currentUser.id && m.receiverId === activePartner.id) || 
    (m.senderId === activePartner.id && m.receiverId === currentUser.id)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  const canScheduleMeeting = currentUser.meetingsThisMonth < 5;

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Sidebar with conversations */}
      <div className="w-1/4 border-r bg-muted/50 flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold">Messages</h2>
        </div>
        <ScrollArea className="flex-grow">
          {conversationPartners.map(partner => (
             <div key={partner.id} className="flex items-center gap-3 p-4 cursor-pointer hover:bg-muted bg-primary/10 border-r-4 border-primary">
                <Avatar>
                    <AvatarImage src={partner.avatarUrl} />
                    <AvatarFallback>{partner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow overflow-hidden">
                    <p className="font-semibold truncate">{partner.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{activeMessages.slice(-1)[0]?.content}</p>
                </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Main chat window */}
      <div className="flex-1 flex flex-col">
        {activePartner && (
          <>
            {/* Chat header */}
            <div className="p-4 border-b flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Avatar>
                    <AvatarImage src={activePartner.avatarUrl} />
                    <AvatarFallback>{activePartner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{activePartner.name}</h3>
                  <p className="text-sm text-muted-foreground">{activePartner.college}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" asChild>
                    <Link href={`/users/${activePartner.id}`}><User className="h-4 w-4"/></Link>
                </Button>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            {/* The button is wrapped in a span to allow tooltip on disabled button */}
                            <span>
                                <Button variant="outline" disabled={!canScheduleMeeting}>
                                    <Video className="mr-2 h-4 w-4"/> Schedule Meeting
                                </Button>
                            </span>
                        </TooltipTrigger>
                        {!canScheduleMeeting && (
                            <TooltipContent>
                                <div className="flex items-center">
                                    <AlertTriangle className="h-4 w-4 mr-2 text-accent" />
                                    <p>Meeting limit reached.</p>
                                    <Button variant="link" size="sm" asChild className="text-accent p-1 h-auto">
                                        <Link href="/pricing">Upgrade?</Link>
                                    </Button>
                                </div>
                            </TooltipContent>
                        )}
                    </Tooltip>
                </TooltipProvider>

              </div>
            </div>
            {/* Messages area */}
            <ScrollArea className="flex-grow p-4 bg-muted/20">
              <div className="space-y-4">
                {activeMessages.map(message => (
                  <div key={message.id} className={`flex ${message.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${message.senderId === currentUser.id ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
                      <p>{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            {/* Message input */}
            <div className="p-4 border-t">
              <div className="relative">
                <Input placeholder="Type a message..." className="pr-12"/>
                <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                  <Send className="h-4 w-4"/>
                </Button>
              </div>
            </div>
          </>
        )}
        {!activePartner && (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
                <MessageSquare className="h-16 w-16 text-muted-foreground/50 mb-4"/>
                <h3 className="text-xl font-semibold">No active conversations</h3>
                <p className="text-muted-foreground">Start connecting with people to message them.</p>
            </div>
        )}
      </div>
    </div>
  );
}
