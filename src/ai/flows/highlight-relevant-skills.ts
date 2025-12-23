'use server';

/**
 * @fileOverview Highlights relevant skills from a user's messages for better matching.
 *
 * - highlightRelevantSkills - Analyzes messages to suggest skills to highlight.
 * - HighlightRelevantSkillsInput - The input type for the highlightRelevantSkills function.
 * - HighlightRelevantSkillsOutput - The return type for the highlightRelevantSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightRelevantSkillsInputSchema = z.object({
  messages: z.array(z.string()).describe('The user messages to analyze.'),
  skills: z.array(z.string()).describe('The user selectable skills.'),
});
export type HighlightRelevantSkillsInput = z.infer<
  typeof HighlightRelevantSkillsInputSchema
>;

const HighlightRelevantSkillsOutputSchema = z.object({
  highlightedSkills: z
    .array(z.string())
    .describe('The skills to highlight based on message analysis.'),
});
export type HighlightRelevantSkillsOutput = z.infer<
  typeof HighlightRelevantSkillsOutputSchema
>;

export async function highlightRelevantSkills(
  input: HighlightRelevantSkillsInput
): Promise<HighlightRelevantSkillsOutput> {
  return highlightRelevantSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'highlightRelevantSkillsPrompt',
  input: {schema: HighlightRelevantSkillsInputSchema},
  output: {schema: HighlightRelevantSkillsOutputSchema},
  prompt: `You are an expert at identifying relevant skills from user messages.

Given the following messages from a user:
{{#each messages}}
- {{{this}}}
{{/each}}

And the following selectable skills:
{{#each skills}}
- {{{this}}}
{{/each}}

Determine which skills are most relevant to highlight for this user to increase their chances of forming a team. Only select skills that are mentioned and relevant in the provided messages.

Output only the array of skills to highlight.`,
});

const highlightRelevantSkillsFlow = ai.defineFlow(
  {
    name: 'highlightRelevantSkillsFlow',
    inputSchema: HighlightRelevantSkillsInputSchema,
    outputSchema: HighlightRelevantSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
