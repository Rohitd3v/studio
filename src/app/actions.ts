'use server';

import { z } from 'zod';
import {
  generateLandingPageHeadline,
  type GenerateLandingPageHeadlineInput,
} from '@/ai/flows/generate-landing-page-headline';

const headlineSchema = z.object({
  productName: z.string().min(1, 'Product name is required.'),
  targetAudience: z.string().min(1, 'Target audience is required.'),
  keyBenefit: z.string().min(1, 'Key benefit is required.'),
  tone: z.string().min(1, 'Tone is required.'),
});

export async function handleHeadlineGeneration(
  data: GenerateLandingPageHeadlineInput
) {
  const validation = headlineSchema.safeParse(data);

  if (!validation.success) {
    return {
      error: validation.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateLandingPageHeadline(data);
    return {
      headline: result.headline,
    };
  } catch (error) {
    console.error(error);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}


const consultationSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    company: z.string().min(2, "Company name must be at least 2 characters."),
    email: z.string().email("Invalid email address."),
});

export async function handleConsultationRequest(data: unknown) {
    const validation = consultationSchema.safeParse(data);

    if (!validation.success) {
        return { 
            success: false,
            message: "Invalid form data."
        };
    }

    // Here you would typically send an email, save to a database, etc.
    // For this demo, we'll just log it and simulate success.
    console.log("New consultation request:", validation.data);
    
    return { 
        success: true,
        message: "Your consultation request has been submitted!"
    };
}
