'use server';
/**
 * @fileOverview An AI agent that summarizes a video's content based on its description.
 *
 * - summarizeVideoDescription - A function that handles the video description summarization process.
 * - SummarizeVideoDescriptionInput - The input type for the summarizeVideoDescription function.
 * - SummarizeVideoDescriptionOutput - The return type for the summarizeVideoDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeVideoDescriptionInputSchema = z.object({
  videoDescription: z.string().describe("The full description of the YouTube video."),
});
export type SummarizeVideoDescriptionInput = z.infer<typeof SummarizeVideoDescriptionInputSchema>;

const SummarizeVideoDescriptionOutputSchema = z.object({
  summary: z.string().describe("A concise summary of the video's content."),
});
export type SummarizeVideoDescriptionOutput = z.infer<typeof SummarizeVideoDescriptionOutputSchema>;

export async function summarizeVideoDescription(input: SummarizeVideoDescriptionInput): Promise<SummarizeVideoDescriptionOutput> {
  return summarizeVideoDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeVideoDescriptionPrompt',
  input: {schema: SummarizeVideoDescriptionInputSchema},
  output: {schema: SummarizeVideoDescriptionOutputSchema},
  prompt: `You are an expert content summarizer. Your task is to provide a concise summary of the given video description.

Video Description: {{{videoDescription}}}

Please provide a summary that captures the main topic and key points of the video, ideally within 2-3 sentences.`,
});

const summarizeVideoDescriptionFlow = ai.defineFlow(
  {
    name: 'summarizeVideoDescriptionFlow',
    inputSchema: SummarizeVideoDescriptionInputSchema,
    outputSchema: SummarizeVideoDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
