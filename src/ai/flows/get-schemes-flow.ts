
'use server';

/**
 * @fileOverview Generates government scheme recommendations using AI.
 *
 * - getSchemes - A function that returns AI-powered scheme recommendations.
 * - GetSchemesInput - The input type for the getSchemes function.
 * - GetSchemesOutput - The return type for the getSchemes function.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Input Schema
const GetSchemesInputSchema = z.object({
  filters: z.array(z.string()).describe("A list of filters to apply, such as 'For Farmers', 'Central', or 'State: Odisha'."),
  searchTerm: z.string().optional().describe("A search term to narrow down the schemes."),
});
export type GetSchemesInput = z.infer<typeof GetSchemesInputSchema>;

// Individual Scheme Schema
const SchemeSchema = z.object({
    title: z.string().describe("The official title of the government scheme."),
    description: z.string().describe("A concise, one-paragraph summary of the scheme's purpose and benefits."),
    fullDescription: z.string().describe("A detailed, multi-paragraph article about the scheme, explaining its objective, benefits, and eligibility criteria."),
    tags: z.array(z.string()).describe("A list of relevant tags (e.g., 'Subsidy', 'Insurance', 'For Farmers', 'Central')."),
    impact: z.string().describe("A short paragraph explaining the real-world impact or significance of the scheme."),
    link: z.string().url().describe("The valid, official URL for the government scheme's details page."),
});
export type Scheme = z.infer<typeof SchemeSchema>;

// Output Schema
const GetSchemesOutputSchema = z.object({
  schemes: z.array(SchemeSchema).max(5).describe("A list of up to 5 relevant government schemes based on the filters."),
});
export type GetSchemesOutput = z.infer<typeof GetSchemesOutputSchema>;


const schemePrompt = ai.definePrompt({
    name: 'schemePrompt',
    input: { schema: GetSchemesInputSchema },
    output: { schema: GetSchemesOutputSchema },
    prompt: `You are an expert AI assistant specializing in Indian agricultural government schemes. Your task is to generate a list of relevant schemes based on the provided filters and search term.

Generate a list of up to 5 schemes. For each scheme, provide:
1.  The official title.
2.  A concise, one-paragraph summary.
3.  A detailed, multi-paragraph 'fullDescription' about the scheme, explaining its objective, benefits, and eligibility criteria.
4.  A list of relevant tags (e.g., 'Subsidy', 'Insurance', 'For Farmers', 'Central', 'State: [StateName]').
5.  A short paragraph explaining the scheme's impact.
6.  The official government URL for the scheme's details page. Ensure this is a real and valid URL.

Context:
- User Filters: {{{json filters}}}
- Search Term: {{{searchTerm}}}

Generate schemes that are highly relevant to the combination of filters and search term provided. Ensure the information is accurate and up-to-date. If no specific filters are given, provide a mix of popular and impactful schemes.`,
});

const getSchemesFlow = ai.defineFlow(
  {
    name: 'getSchemesFlow',
    inputSchema: GetSchemesInputSchema,
    outputSchema: GetSchemesOutputSchema,
  },
  async (input) => {
    const { output } = await schemePrompt(input);
    if (!output) {
      throw new Error("AI model failed to generate schemes.");
    }
    return output;
  }
);


export async function getSchemes(input: GetSchemesInput): Promise<GetSchemesOutput> {
  return getSchemesFlow(input);
}
