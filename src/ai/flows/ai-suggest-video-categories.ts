'use server';
/**
 * @fileOverview An AI agent that suggests broad categories for YouTube videos based on their title and description.
 *
 * - suggestVideoCategories - A function that suggests categories for a video.
 * - SuggestVideoCategoriesInput - The input type for the suggestVideoCategories function.
 * - SuggestVideoCategoriesOutput - The return type for the suggestVideoCategories function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestVideoCategoriesInputSchema = z.object({
  title: z.string().describe('The title of the YouTube video.'),
  description: z.string().describe('The description of the YouTube video.'),
});
export type SuggestVideoCategoriesInput = z.infer<typeof SuggestVideoCategoriesInputSchema>;

const SuggestVideoCategoriesOutputSchema = z.object({
  categories: z.array(z.string()).describe('A list of broad categories or themes for the video.'),
});
export type SuggestVideoCategoriesOutput = z.infer<typeof SuggestVideoCategoriesOutputSchema>;

export async function suggestVideoCategories(input: SuggestVideoCategoriesInput): Promise<SuggestVideoCategoriesOutput> {
  return suggestVideoCategoriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestVideoCategoriesPrompt',
  input: { schema: SuggestVideoCategoriesInputSchema },
  output: { schema: SuggestVideoCategoriesOutputSchema },
  prompt: `You are an AI assistant that categorizes YouTube videos.
Based on the following video title and description, suggest up to 3 broad categories or themes that best describe the video content.
Focus on general topics rather than specific details and avoid overly specific or niche categories.

Video Title: {{{title}}}
Video Description: {{{description}}}`,
});

const suggestVideoCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestVideoCategoriesFlow',
    inputSchema: SuggestVideoCategoriesInputSchema,
    outputSchema: SuggestVideoCategoriesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
