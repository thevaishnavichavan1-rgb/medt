'use server';
/**
 * @fileOverview Summarizes daily medication adherence into a simple string.
 *
 * - generateDailySummary - A function that generates a summary of daily medication adherence.
 * - DailySummaryInput - The input type for the generateDailySummary function.
 * - DailySummaryOutput - The return type for the generateDailySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailySummaryInputSchema = z.object({
  medicationName: z.string().describe('The name of the medication.'),
  dosesTaken: z.number().describe('The number of doses taken today.'),
  dosesScheduled: z.number().describe('The total number of doses scheduled for today.'),
});
export type DailySummaryInput = z.infer<typeof DailySummaryInputSchema>;

const DailySummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the daily medication adherence.'),
});
export type DailySummaryOutput = z.infer<typeof DailySummaryOutputSchema>;

export async function generateDailySummary(input: DailySummaryInput): Promise<DailySummaryOutput> {
  return dailySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailySummaryPrompt',
  input: {schema: DailySummaryInputSchema},
  output: {schema: DailySummaryOutputSchema},
  prompt: `You are a helpful health assistant. Please provide a concise summary of the patient\'s medication adherence for today.

Medication: {{medicationName}}
Doses Taken: {{dosesTaken}}
Doses Scheduled: {{dosesScheduled}}

Summary: `,
});

const dailySummaryFlow = ai.defineFlow(
  {
    name: 'dailySummaryFlow',
    inputSchema: DailySummaryInputSchema,
    outputSchema: DailySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
