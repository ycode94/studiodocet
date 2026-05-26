'use server';
/**
 * @fileOverview An AI tool to triage patient symptoms and create a concise medical brief.
 *
 * - summarizeSymptoms - A function that analyzes patient data and generates a medical brief.
 * - SummarizeSymptomsInput - The input type for the summarizeSymptoms function.
 * - SummarizeSymptomsOutput - The return type for the summarizeSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSymptomsInputSchema = z.object({
  symptoms: z.string().describe('A detailed description of the patient\'s symptoms.'),
  complaint: z.string().describe('The patient\'s primary complaint or reason for consultation.'),
  duration: z.string().describe('The duration for which the patient has been experiencing the symptoms.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo relevant to the symptoms, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SummarizeSymptomsInput = z.infer<typeof SummarizeSymptomsInputSchema>;

const SummarizeSymptomsOutputSchema = z.string().describe('A concise medical brief summarizing the patient\'s condition.');
export type SummarizeSymptomsOutput = z.infer<typeof SummarizeSymptomsOutputSchema>;

export async function summarizeSymptoms(input: SummarizeSymptomsInput): Promise<SummarizeSymptomsOutput> {
  return summarizeSymptomsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSymptomsPrompt',
  input: {schema: SummarizeSymptomsInputSchema},
  output: {schema: SummarizeSymptomsOutputSchema},
  prompt: `You are an AI assistant designed to create concise medical briefs for doctors based on patient-provided information.

Analyze the following patient details and summarize them into a brief medical summary, suitable for a doctor to quickly grasp the core issue. Focus on key symptoms, the primary complaint, and the duration.

Patient Symptoms: {{{symptoms}}}
Patient Complaint: {{{complaint}}}
Duration: {{{duration}}}
{{#if photoDataUri}}Additional context from image: {{media url=photoDataUri}}{{/if}}

Provide a summary that is professional, clear, and highlights essential information for a quick medical review.`,
});

const summarizeSymptomsFlow = ai.defineFlow(
  {
    name: 'summarizeSymptomsFlow',
    inputSchema: SummarizeSymptomsInputSchema,
    outputSchema: SummarizeSymptomsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
