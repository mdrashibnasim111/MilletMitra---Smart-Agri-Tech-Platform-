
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
import { format, subDays, addDays } from 'date-fns';

// Input Schema
const PredictMarketPriceInputSchema = z.object({
  milletType: z.string().describe("The type of millet for which to predict the price (e.g., 'Pearl Millet')."),
  days: z.number().int().describe("The number of days into the future (positive) or past (negative) to predict."),
});
export type PredictMarketPriceInput = z.infer<typeof PredictMarketPriceInputSchema>;

// Individual Price Prediction Schema
const PricePredictionSchema = z.object({
    date: z.string().describe("The date for the prediction in 'MMM d' format (e.g., 'Jul 15')."),
    price: z.number().describe("The predicted price for that date."),
});
export type PricePrediction = z.infer<typeof PricePredictionSchema>;

// Output Schema
const PredictMarketPriceOutputSchema = z.object({
  predictions: z.array(PricePredictionSchema).describe("An array of price predictions for the specified period."),
  analysis: z.string().describe("A brief, one-sentence analysis of the price trend."),
});
export type PredictMarketPriceOutput = z.infer<typeof PredictMarketPriceOutputSchema>;


const marketPricePrompt = ai.definePrompt({
    name: 'marketPricePrompt',
    input: { schema: PredictMarketPriceInputSchema },
    output: { schema: PredictMarketPriceOutputSchema },
    prompt: `You are an expert agricultural market analyst. Your task is to predict the market price for a given type of millet over a specified number of days. If the number of days is positive, you are predicting the future. If it is negative, you are providing historical data.

Generate a series of price points. For the output, create a JSON object containing a list of prediction points and a brief analysis.
Each prediction point should have a 'date' and a 'price'. Generate roughly 10-15 data points, evenly spaced throughout the requested period.
The dates should be formatted as 'MMM d' (e.g., 'Aug 5').
The prices should fluctuate realistically based on historical trends, seasonality, and market demand for the specified millet.

Millet Type: {{{milletType}}}
Prediction Period: {{{days}}} days from today.

Base the price on realistic current market values for millets in India (e.g., between ₹50 and ₹100 per kg). The trend should be logical (e.g., future predictions might show an increase, historical data will show past fluctuations).`,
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
    // Ensure dates are sorted correctly regardless of past or future
    const sortedPredictions = output.predictions.sort((a, b) => {
        const dateA = new Date(a.date + `, ${new Date().getFullYear()}`);
        const dateB = new Date(b.date + `, ${new Date().getFullYear()}`);
        return dateA.getTime() - dateB.getTime();
    });
    
    return { ...output, predictions: sortedPredictions };
  }
);


export async function predictMarketPrice(input: PredictMarketPriceInput): Promise<PredictMarketPriceOutput> {
  return predictMarketPriceFlow(input);
}
