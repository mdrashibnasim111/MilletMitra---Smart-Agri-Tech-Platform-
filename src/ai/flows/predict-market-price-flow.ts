
'use server';

/**
 * @fileOverview Predicts market prices for millet crops.
 *
 * - predictMarketPrice - A function that returns AI-powered price predictions.
 * - PredictMarketPriceInput - The input type for the predictMarketPrice function.
 * - PredictMarketPriceOutput - The return type for the predictMarketPrice function.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { format } from 'date-fns';

// Input Schema
export const PredictMarketPriceInputSchema = z.object({
  milletType: z.string().describe("The type of millet for which to predict the price (e.g., 'Pearl Millet')."),
  days: z.number().int().positive().describe("The number of days into the future to predict."),
});
export type PredictMarketPriceInput = z.infer<typeof PredictMarketPriceInputSchema>;

// Individual Price Prediction Schema
export const PricePredictionSchema = z.object({
    date: z.string().describe("The date for the prediction in 'MMM d' format (e.g., 'Jul 15')."),
    price: z.number().describe("The predicted price for that date."),
});
export type PricePrediction = z.infer<typeof PricePredictionSchema>;

// Output Schema
export const PredictMarketPriceOutputSchema = z.object({
  predictions: z.array(PricePredictionSchema).describe("An array of price predictions for the specified period."),
  analysis: z.string().describe("A brief, one-sentence analysis of the price trend."),
});
export type PredictMarketPriceOutput = z.infer<typeof PredictMarketPriceOutputSchema>;


const marketPricePrompt = ai.definePrompt({
    name: 'marketPricePrompt',
    input: { schema: PredictMarketPriceInputSchema },
    output: { schema: PredictMarketPriceOutputSchema },
    prompt: `You are an expert agricultural market analyst. Your task is to predict the market price for a given type of millet over a specified number of days.

Generate a series of price predictions. For the output, create a JSON object containing a list of prediction points and a brief analysis.
Each prediction point should have a 'date' and a 'price'. Generate roughly 10-15 data points, evenly spaced throughout the requested period.
The dates should be formatted as 'MMM d' (e.g., 'Aug 5').
The prices should fluctuate realistically based on historical trends, seasonality, and market demand for the specified millet.

Millet Type: {{{milletType}}}
Prediction Period: Next {{{days}}} days.

Start the prediction from today's date: ${format(new Date(), 'MMM d, yyyy')}. Base the initial price on realistic current market values for millets in India (e.g., between ₹50 and ₹100 per kg).`,
});

const predictMarketPriceFlow = ai.defineFlow(
  {
    name: 'predictMarketPriceFlow',
    inputSchema: PredictMarketPriceInputSchema,
    outputSchema: PredictMarketPriceOutputSchema,
  },
  async (input) => {
    const { output } = await marketPricePrompt(input);
    if (!output) {
      throw new Error("AI model failed to generate price predictions.");
    }
    return output;
  }
);


export async function predictMarketPrice(input: PredictMarketPriceInput): Promise<PredictMarketPriceOutput> {
  return predictMarketPriceFlow(input);
}
