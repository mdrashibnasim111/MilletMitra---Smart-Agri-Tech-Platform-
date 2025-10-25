
'use server';

/**
 * @fileOverview A plant problem diagnosis AI flow.
 *
 * - diagnoseCrop - A function that handles the crop diagnosis process.
 * - DiagnoseCropInput - The input type for the diagnoseCrop function.
 * - DiagnoseCropOutput - The return type for the diagnoseCrop function.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Input Schema for the Crop Diagnosis Flow
export type DiagnoseCropInput = z.infer<typeof DiagnoseCropInputSchema>;
const DiagnoseCropInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

// Output Schema for the Crop Diagnosis Flow
export type DiagnoseCropOutput = z.infer<typeof DiagnoseCropOutputSchema>;
const DiagnoseCropOutputSchema = z.object({
  isPlant: z.boolean().describe('Whether or not the input is a plant.'),
  identification: z.object({
    commonName: z
      .string()
      .describe('The common name of the identified plant.'),
    latinName: z
      .string()
      .describe('The Latin, or scientific, name of the identified plant.'),
  }),
  diagnosis: z.object({
    isHealthy: z.boolean().describe('Whether or not the plant is healthy.'),
    problem: z
      .string()
      .describe(
        "The primary problem or disease affecting the plant. Should be 'Healthy' if the plant is fine."
      ),
    description: z
      .string()
      .describe('A brief, one-paragraph description of the diagnosis.'),
    severity: z
      .enum(['Low', 'Medium', 'High', 'Unknown'])
      .describe(
        'The severity of the diagnosed problem. "Unknown" if not applicable.'
      ),
  }),
  remedy: z.object({
    actions: z
      .array(z.string())
      .describe(
        'A list of concrete, actionable steps to address the problem. Provide at least 3 actions. If healthy, suggest general care tips.'
      ),
  }),
});

// The Genkit Prompt for plant diagnosis
const diagnoseCropPrompt = ai.definePrompt({
  name: 'diagnoseCropPrompt',
  input: { schema: DiagnoseCropInputSchema },
  output: { schema: DiagnoseCropOutputSchema },
  prompt: `You are an expert botanist specializing in diagnosing diseases in millet crops from images. Your task is to analyze the provided photo and determine the health status of the millet plant.

First, determine if the image contains a millet plant. If it does not, set 'isPlant' to false and provide default or empty values for all other fields.

If it is a millet plant, identify its common and Latin names.

Then, carefully examine the plant for any signs of disease, pests, or nutritional deficiencies.
- If the plant appears healthy, set 'isHealthy' to true, set 'problem' to "Healthy", and provide general care tips for millet as remedy actions.
- If the plant is unhealthy, identify the most likely problem. Set 'isHealthy' to false, describe the problem, estimate its severity, and provide a list of clear, actionable steps for treatment.

Your response must be in the specified JSON format.

Photo: {{media url=photoDataUri}}`,
});

// The main flow function that orchestrates the diagnosis
const diagnoseCropFlow = ai.defineFlow(
  {
    name: 'diagnoseCropFlow',
    inputSchema: DiagnoseCropInputSchema,
    outputSchema: DiagnoseCropOutputSchema,
  },
  async (input) => {
    const { output } = await diagnoseCropPrompt(input);
    if (!output) {
      throw new Error('The AI model did not return a valid response.');
    }
    return output;
  }
);

/**
 * Wrapper function to be called from the client-side.
 * It invokes the Genkit flow and returns the diagnosis.
 * @param input The image data URI for the plant to be diagnosed.
 * @returns A promise that resolves to the diagnosis output.
 */
export async function diagnoseCrop(
  input: DiagnoseCropInput
): Promise<DiagnoseCropOutput> {
  return diagnoseCropFlow(input);
}
