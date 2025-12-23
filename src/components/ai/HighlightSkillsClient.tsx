"use client";

import { useState, useTransition } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { getHighlightedSkills } from '@/app/actions';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { useUser } from '@/firebase';

export default function HighlightSkillsClient() {
  const [isPending, startTransition] = useTransition();
  const [highlightedSkills, setHighlightedSkills] = useState<string[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();

  const handleAnalyzeSkills = () => {
    if (!user) return;
    startTransition(async () => {
      const result = await getHighlightedSkills(user.uid);

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: result.error,
        });
      } else if (result.highlightedSkills) {
        if (result.highlightedSkills.length > 0) {
            setHighlightedSkills(result.highlightedSkills);
            setIsDialogOpen(true);
        } else {
             toast({
                title: 'No new highlights',
                description: "We didn't find any new skills to highlight from your recent conversations.",
            });
        }
      }
    });
  };

  return (
    <>
      <Button onClick={handleAnalyzeSkills} disabled={isPending}>
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        Analyze with AI
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
                <Sparkles className="text-primary"/>
                AI Skill Recommendations
            </DialogTitle>
            <DialogDescription>
              Based on your recent messages, we suggest highlighting these skills to attract better matches.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="flex flex-wrap gap-2">
              {highlightedSkills.map(skill => (
                <Badge key={skill} variant="default" className="text-base px-3 py-1">
                    {skill}
                </Badge>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => {
                // In a real app, this would update the user's profile in Firestore
                toast({ title: "Profile Updated!", description: "Your highlighted skills are now live."});
                setIsDialogOpen(false)
            }}>
                Apply Highlights
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
