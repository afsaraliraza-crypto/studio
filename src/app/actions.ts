'use server';

import { suggestDosage, type DosageSuggestionInput, type DosageSuggestionOutput } from '@/ai/flows/dosage-suggestion';

export async function getDosageSuggestion(input: DosageSuggestionInput): Promise<DosageSuggestionOutput | null> {
  try {
    const output = await suggestDosage(input);
    return output;
  } catch (error) {
    console.error('Error in getDosageSuggestion action:', error);
    return null;
  }
}
