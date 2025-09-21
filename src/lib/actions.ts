'use server';

import { detectHighStress } from '@/ai/flows/detect-high-stress';
import { connectToCrisisResources } from '@/ai/flows/connect-to-crisis-resources';
import { empatheticResponse } from '@/ai/flows/empathetic-response';

export type AiResponse = {
  type: 'empathetic' | 'crisis';
  content: string;
  resources?: string;
};

export async function runAiConversation(
  message: string,
  history: string
): Promise<AiResponse> {
  try {
    const stressResult = await detectHighStress({ text: message });

    if (stressResult.isHighStress) {
      const crisisResult = await connectToCrisisResources({
        conversationHistory: history,
        recentMessage: message,
      });

      if (crisisResult.shouldConnect && crisisResult.resources) {
        return {
          type: 'crisis',
          content: "It sounds like you're going through a lot right now, and I want to make sure you get the best possible support. It's really important to talk to someone who can help you through this.",
          resources: crisisResult.resources,
        };
      }
    }

    const response = await empatheticResponse({ userInput: message });
    return {
      type: 'empathetic',
      content: response.response,
    };
  } catch (error) {
    console.error("AI conversation error:", error);
    return {
      type: 'empathetic',
      content: "I'm having a little trouble connecting right now. Please try again in a moment.",
    }
  }
}
