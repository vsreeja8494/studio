'use server';

import { generateProfessionalPhoto } from '@/ai/flows/generate-professional-photo';

export async function createProfessionalPhoto(photoDataUri: string) {
  try {
    if (!photoDataUri) {
      throw new Error('Photo data is missing.');
    }
    const result = await generateProfessionalPhoto({ photoDataUri });
    return { success: true, data: result };
  } catch (error: any) {
    console.error('Error generating professional photo:', error);
    return {
      success: false,
      error: error.message || 'Failed to generate photo.',
    };
  }
}
