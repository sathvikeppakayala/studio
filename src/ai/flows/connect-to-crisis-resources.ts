'use server';

/**
 * @fileOverview A flow for responsibly connecting users in crisis to professional helplines and resources.
 *
 * - connectToCrisisResources - A function that handles the process of determining if a user needs crisis support and provides resources.
 * - ConnectToCrisisResourcesInput - The input type for the connectToCrisisResources function.
 * - ConnectToCrisisResourcesOutput - The return type for the connectToCrisisResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConnectToCrisisResourcesInputSchema = z.object({
  conversationHistory: z
    .string()
    .describe('The complete conversation history between the user and the bot.'),
  recentMessage: z.string().describe('The most recent message from the user.'),
});
export type ConnectToCrisisResourcesInput = z.infer<
  typeof ConnectToCrisisResourcesInputSchema
>;

const ConnectToCrisisResourcesOutputSchema = z.object({
  shouldConnect: z
    .boolean()
    .describe(
      'Whether the user should be connected to crisis resources based on their conversation history and recent message.'
    ),
  reason: z
    .string()
    .describe(
      'The reason why the user should or should not be connected to crisis resources.'
    ),
  resources: z
    .string()
    .optional()
    .describe(
      'A list of crisis resources to display to the user, if shouldConnect is true.'
    ),
});
export type ConnectToCrisisResourcesOutput = z.infer<
  typeof ConnectToCrisisResourcesOutputSchema
>;

export async function connectToCrisisResources(
  input: ConnectToCrisisResourcesInput
): Promise<ConnectToCrisisResourcesOutput> {
  return connectToCrisisResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'connectToCrisisResourcesPrompt',
  input: {schema: ConnectToCrisisResourcesInputSchema},
  output: {schema: ConnectToCrisisResourcesOutputSchema},
  prompt: `You are an AI assistant designed to analyze user conversations and determine if they require immediate connection to crisis resources.

  Here's the user's conversation history:
  {{conversationHistory}}

  Here's the user's most recent message:
  {{recentMessage}}

  Based on the conversation history and the recent message, determine if the user is exhibiting signs of a crisis, such as suicidal ideation, self-harm, or severe emotional distress.

  Respond in the following JSON format:
  {
    "shouldConnect": true or false, // true if the user needs immediate connection to crisis resources, false otherwise
    "reason": "A brief explanation of why the user should or should not be connected to crisis resources.",
    "resources": "A list of crisis resources to display to the user, if shouldConnect is true.  Include names, phone numbers and URLs where available."
  }

  Be conservative in your recommendation. Only connect the user to crisis resources if there is a clear and present danger.
`,
});

const connectToCrisisResourcesFlow = ai.defineFlow(
  {
    name: 'connectToCrisisResourcesFlow',
    inputSchema: ConnectToCrisisResourcesInputSchema,
    outputSchema: ConnectToCrisisResourcesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
