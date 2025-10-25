
'use server';

/**
 * @fileOverview A text translation AI flow using Genkit.
 *
 * - translateText - A function that handles the text translation process.
 * - TranslateTextInput - The input type for the translateText function.
 * - TranslateTextOutput - The return type for the translateText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Input Schema for single text
const TranslateTextInputSchema = z.object({
  text: z.string().describe('The text to be translated.'),
  sourceLanguage: z.string().describe('The source language of the text (e.g., "English").'),
  targetLanguage: z.string().describe('The target language for the translation (e.g., "Hindi").'),
});
export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

// Output Schema for single text
const TranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;


// Input Schema for object translation
const TranslateObjectInputSchema = z.object({
    jsonString: z.string().describe('A JSON string representing an object with key-value pairs to be translated.'),
    sourceLanguage: z.string().describe('The source language of the text (e.g., "English").'),
    targetLanguage: z.string().describe('The target language for the translation (e.g., "Hindi").'),
});
export type TranslateObjectInput = z.infer<typeof TranslateObjectInputSchema>;

// Output Schema for object translation
const TranslateObjectOutputSchema = z.object({
    translatedJsonString: z.string().describe('A JSON string with the translated values.'),
});
export type TranslateObjectOutput = z.infer<typeof TranslateObjectOutputSchema>;


const translatePrompt = ai.definePrompt({
  name: 'translatePrompt',
  input: { schema: TranslateTextInputSchema },
  output: { schema: TranslateTextOutputSchema },
  prompt: `Translate the following text from {{sourceLanguage}} to {{targetLanguage}}.

Text:
"{{text}}"

Return only the translated text.`,
});

const translateObjectPrompt = ai.definePrompt({
    name: 'translateObjectPrompt',
    input: { schema: TranslateObjectInputSchema },
    output: { schema: TranslateObjectOutputSchema },
    prompt: `You are a translation expert. Translate all the string values in the following JSON object from {{sourceLanguage}} to {{targetLanguage}}.
Maintain the exact JSON structure and keys. Only translate the string values.

JSON Object:
{{jsonString}}

Return a valid JSON string with the translated content.`,
});


const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: TranslateTextInputSchema,
    outputSchema: TranslateTextOutputSchema,
  },
  async (input) => {
    const { output } = await translatePrompt(input);
    if (!output) {
      throw new Error('AI model failed to translate the text.');
    }
    return output;
  }
);


const translateObjectFlow = ai.defineFlow(
  {
    name: 'translateObjectFlow',
    inputSchema: TranslateObjectInputSchema,
    outputSchema: TranslateObjectOutputSchema,
  },
  async (input) => {
    const { output } = await translateObjectPrompt(input);
    if (!output) {
      throw new Error('AI model failed to translate the object.');
    }
    return output;
  }
);


export async function translateText(input: TranslateTextInput): Promise<TranslateTextOutput> {
  return translateTextFlow(input);
}

export async function translateObject(input: TranslateObjectInput): Promise<TranslateObjectOutput> {
  return translateObjectFlow(input);
}
