
'use server';

import { generateDailySummary, type DailySummaryInput } from '@/ai/flows/daily-adherence-summary';

export async function getDailySummaryAction(input: DailySummaryInput) {
  try {
    const result = await generateDailySummary(input);
    return { summary: result.summary, error: null };
  } catch (error) {
    console.error('Error generating daily summary:', error);
    return { summary: null, error: 'Failed to generate summary. Please try again.' };
  }
}
