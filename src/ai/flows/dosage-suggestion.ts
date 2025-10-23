// This file implements the AI-powered dosage suggestion feature.

'use server';

/**
 * @fileOverview An AI agent that suggests appropriate dosages based on patient medical records.
 *
 * - suggestDosage - A function that suggests a dosage based on patient medical records.
 * - DosageSuggestionInput - The input type for the suggestDosage function.
 * - DosageSuggestionOutput - The return type for the suggestDosage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DosageSuggestionInputSchema = z.object({
  medicalRecords: z
    .string()
    .describe('The patient medical records including but not limited to age, weight, height, and medical history.'),
  productName: z.string().describe('The name of the medicine.'),
});
export type DosageSuggestionInput = z.infer<typeof DosageSuggestionInputSchema>;

const DosageSuggestionOutputSchema = z.object({
  dosage: z.string().describe('Suggested dosage for the patient.'),
  reasoning: z
    .string()
    .describe('Reasoning behind the suggested dosage based on the medical records.'),
});
export type DosageSuggestionOutput = z.infer<typeof DosageSuggestionOutputSchema>;

export async function suggestDosage(input: DosageSuggestionInput): Promise<DosageSuggestionOutput> {
  return suggestDosageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dosageSuggestionPrompt',
  input: {schema: DosageSuggestionInputSchema},
  output: {schema: DosageSuggestionOutputSchema},
  prompt: `You are an AI assistant specialized in providing dosage suggestions based on patient medical records and the medicine name. Consider the patient's medical history, current symptoms, and the properties of the medicine when suggesting the dosage.

  Medical Records: {{{medicalRecords}}}
  Medicine Name: {{{productName}}}

  Provide a dosage suggestion and explain your reasoning:
  Dosage: {{dosage}}
  Reasoning: {{reasoning}}`,
});

const suggestDosageFlow = ai.defineFlow(
  {
    name: 'suggestDosageFlow',
    inputSchema: DosageSuggestionInputSchema,
    outputSchema: DosageSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
