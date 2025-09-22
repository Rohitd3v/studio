'use server';

/**
 * @fileOverview Generates compelling headlines for a cloud provider landing page using AI.
 *
 * - generateLandingPageHeadline - A function that generates the headline.
 * - GenerateLandingPageHeadlineInput - The input type for the generateLandingPageHeadline function.
 * - GenerateLandingPageHeadlineOutput - The return type for the generateLandingPageHeadline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLandingPageHeadlineInputSchema = z.object({
  productName: z.string().describe('The name of the cloud product.'),
  targetAudience: z.string().describe('The target audience for the landing page (e.g., enterprise businesses, startups).'),
  keyBenefit: z.string().describe('The primary benefit of the product (e.g., increased security, cost savings).'),
  tone: z.string().describe('The desired tone of the headline (e.g., professional, innovative, bold).'),
});
export type GenerateLandingPageHeadlineInput = z.infer<typeof GenerateLandingPageHeadlineInputSchema>;

const GenerateLandingPageHeadlineOutputSchema = z.object({
  headline: z.string().describe('The generated headline for the landing page.'),
});
export type GenerateLandingPageHeadlineOutput = z.infer<typeof GenerateLandingPageHeadlineOutputSchema>;

export async function generateLandingPageHeadline(input: GenerateLandingPageHeadlineInput): Promise<GenerateLandingPageHeadlineOutput> {
  return generateLandingPageHeadlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLandingPageHeadlinePrompt',
  input: {schema: GenerateLandingPageHeadlineInputSchema},
  output: {schema: GenerateLandingPageHeadlineOutputSchema},
  prompt: `You are a marketing expert specializing in creating high-converting headlines for cloud provider landing pages.

  Based on the following information, generate a compelling headline that will capture the attention of the target audience and highlight the key benefit of the product.

  Product Name: {{{productName}}}
  Target Audience: {{{targetAudience}}}
  Key Benefit: {{{keyBenefit}}}
  Tone: {{{tone}}}

  Headline:`, // Ensure the prompt ends with "Headline:" so that the LLM generates ONLY the headline.
});

const generateLandingPageHeadlineFlow = ai.defineFlow(
  {
    name: 'generateLandingPageHeadlineFlow',
    inputSchema: GenerateLandingPageHeadlineInputSchema,
    outputSchema: GenerateLandingPageHeadlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
