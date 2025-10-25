
'use server';

/**
 * @fileOverview Generates personalized recommendations for users.
 *
 * - getRecommendations - A function that returns AI-powered recommendations.
 * - GetRecommendationsInput - The input type for the getRecommendations function.
 * - GetRecommendationsOutput - The return type for the getRecommendations function.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Input Schema
export const GetRecommendationsInputSchema = z.object({
  userContext: z.string().describe("A brief description of the user's recent activity, interests, or role (e.g., 'A farmer who recently bought pearl millet seeds')."),
});
export type GetRecommendationsInput = z.infer<typeof GetRecommendationsInputSchema>;

// Individual Recommendation Schema
export const RecommendationSchema = z.object({
    title: z.string().describe("The catchy title of the recommended product or content."),
    description: z.string().describe("A short, compelling one-sentence reason why this is recommended for the user."),
    fullDescription: z.string().describe("A detailed, two-paragraph explanation of the recommendation, providing depth and context."),
    imageUrl: z.string().url().describe("A URL to an appealing and relevant image for the recommendation."),
});
export type Recommendation = z.infer<typeof RecommendationSchema>;

// Output Schema
export const GetRecommendationsOutputSchema = z.object({
  recommendations: z.array(RecommendationSchema).length(3).describe("A list of exactly 3 personalized recommendations."),
});
export type GetRecommendationsOutput = z.infer<typeof GetRecommendationsOutputSchema>;


const recommendationPrompt = ai.definePrompt({
    name: 'recommendationPrompt',
    input: { schema: GetRecommendationsInputSchema },
    output: { schema: GetRecommendationsOutputSchema },
    prompt: `You are an AI assistant for MilletMitra, an agricultural platform. Your task is to provide personalized recommendations to users based on their context.

Generate a list of 3 relevant recommendations. For each recommendation, provide:
1. A catchy title.
2. A short, one-sentence description explaining the relevance.
3. A longer, two-paragraph 'fullDescription' that goes into more detail.
4. A valid public image URL from 'picsum.photos'. Use a unique seed for each image (e.g., https://picsum.photos/seed/123/400/300).

User Context: {{{userContext}}}

Generate recommendations that would be helpful for this user. Examples include suggesting complementary products (like specific fertilizers for a purchased seed), relevant articles, or new types of crops they might be interested in. Ensure the image URLs are from picsum.photos and are publicly accessible and visually appealing.`,
});

const getRecommendationsFlow = ai.defineFlow(
  {
    name: 'getRecommendationsFlow',
    inputSchema: GetRecommendationsInputSchema,
    outputSchema: GetRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await recommendationPrompt(input);
    if (!output) {
      throw new Error("AI model failed to generate recommendations.");
    }
    return output;
  }
);


export async function getRecommendations(input: GetRecommendationsInput): Promise<GetRecommendationsOutput> {
  return getRecommendationsFlow(input);
}
