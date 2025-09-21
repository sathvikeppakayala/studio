'use server';

/**
 * @fileOverview This flow uses sentiment analysis to detect high-stress situations in user conversations.
 *
 * - detectHighStress - A function that detects high stress levels in user input.
 * - DetectHighStressInput - The input type for the detectHighStress function.
 * - DetectHighStressOutput - The return type for the detectHighStress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectHighStressInputSchema = z.object({
  text: z.string().describe('The user input text to analyze for stress levels.'),
});
export type DetectHighStressInput = z.infer<typeof DetectHighStressInputSchema>;

const DetectHighStressOutputSchema = z.object({
  isHighStress: z.boolean().describe('Whether the input text indicates a high level of stress.'),
  sentimentScore: z
    .number()
    .describe('The sentiment score of the input text, ranging from -1 (negative) to 1 (positive).'),
});
export type DetectHighStressOutput = z.infer<typeof DetectHighStressOutputSchema>;

export async function detectHighStress(input: DetectHighStressInput): Promise<DetectHighStressOutput> {
  return detectHighStressFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectHighStressPrompt',
  input: {schema: DetectHighStressInputSchema},
  output: {schema: DetectHighStressOutputSchema},
  prompt: `You are a sentiment analysis expert. Analyze the following text and determine if the user is experiencing high stress levels.

Text: {{{text}}}

Return a JSON object with the following fields:
- isHighStress: true if the text indicates a high level of stress, false otherwise.
- sentimentScore: A sentiment score of the input text, ranging from -1 (very negative) to 1 (very positive). Scores below -0.5 indicate high stress.`,
});

const detectHighStressFlow = ai.defineFlow(
  {
    name: 'detectHighStressFlow',
    inputSchema: DetectHighStressInputSchema,
    outputSchema: DetectHighStressOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
