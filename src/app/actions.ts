'use server';

import { highlightRelevantSkills, HighlightRelevantSkillsOutput } from '@/ai/flows/highlight-relevant-skills';
// import { users, messages as mockMessages } from '@/lib/data';

/**
 * Analyzes a user's messages to suggest skills to highlight on their profile.
 * This is a server action that securely calls a Genkit AI flow.
 *
 * @param userId - The ID of the user whose skills are to be analyzed.
 * @returns A promise that resolves to the highlighted skills or an error object.
 */
export async function getHighlightedSkills(userId: string): Promise<HighlightRelevantSkillsOutput | { error: string }> {
  try {
    // This will be replaced with a Firestore query to get user and messages.
    const user = { skills: [{name: 'React'}, {name: 'Node.js'}]}; // Placeholder
    const userMessages: string[] = []; // Placeholder

    if (!user) {
      throw new Error('User not found');
    }

    if (userMessages.length === 0) {
      // Return an empty array if the user has no messages to analyze.
      return { highlightedSkills: [] };
    }

    const input = {
      messages: userMessages,
      skills: user.skills.map(s => s.name),
    };

    const result = await highlightRelevantSkills(input);
    return result;
  } catch (error) {
    console.error("Error in getHighlightedSkills server action:", error);
    return { error: 'Failed to get skill highlights from AI.' };
  }
}
