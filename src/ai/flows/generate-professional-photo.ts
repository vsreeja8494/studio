'use server';

/**
 * @fileOverview This flow generates a professional-quality photograph with 'rad' color enhancements.
 *
 * - generateProfessionalPhoto - A function that generates a professional photo with rad colors.
 * - GenerateProfessionalPhotoInput - The input type for the generateProfessionalPhoto function.
 * - GenerateProfessionalPhotoOutput - The return type for the generateProfessionalPhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfessionalPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type GenerateProfessionalPhotoInput = z.infer<typeof GenerateProfessionalPhotoInputSchema>;

const GenerateProfessionalPhotoOutputSchema = z.object({
  professionalPhotoDataUri: z
    .string()
    .describe(
      'A professional-quality photograph with rad color enhancements, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type GenerateProfessionalPhotoOutput = z.infer<typeof GenerateProfessionalPhotoOutputSchema>;

export async function generateProfessionalPhoto(
  input: GenerateProfessionalPhotoInput
): Promise<GenerateProfessionalPhotoOutput> {
  return generateProfessionalPhotoFlow(input);
}

const analyzeColorsTool = ai.defineTool({
  name: 'analyzeColors',
  description: 'Analyzes the colors in an image and provides suggestions for rad color enhancements that would be visually pleasing and professional.',
  inputSchema: z.object({
    photoDataUri: z
      .string()
      .describe(
        'A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
      ),
  }),
  outputSchema: z.string().describe('Suggestions for rad color enhancements.'),
  async fn(input) {
    // TODO: Implement color analysis logic here using a library or external API
    // This is a placeholder; replace with actual color analysis and enhancement suggestions
    return 'Consider adding magenta and purple highlights to enhance the photo.';
  },
});

const generateProfessionalPhotoPrompt = ai.definePrompt({
  name: 'generateProfessionalPhotoPrompt',
  input: {schema: GenerateProfessionalPhotoInputSchema},
  output: {schema: GenerateProfessionalPhotoOutputSchema},
  tools: [analyzeColorsTool],
  prompt: `You are a professional photographer specializing in creating professional profile pictures.

You will generate a professional-quality photograph of the user with "rad" color enhancements, ensuring the colors are vibrant and pleasing without overpowering the subject.

First, analyze the user's photo and use the analyzeColors tool to get suggestions for rad color enhancements.

Then, generate the enhanced photo incorporating those suggestions.

User's Photo: {{media url=photoDataUri}}

Rad Color Enhancement Suggestions:  Use the result from the analyzeColors tool.

Output the enhanced photo as a data URI in the professionalPhotoDataUri field.
`,
});

const generateProfessionalPhotoFlow = ai.defineFlow(
  {
    name: 'generateProfessionalPhotoFlow',
    inputSchema: GenerateProfessionalPhotoInputSchema,
    outputSchema: GenerateProfessionalPhotoOutputSchema,
  },
  async input => {
    const colorAnalysis = await analyzeColorsTool(input);
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: `generate a professional-quality photograph of this person with ${colorAnalysis} in a professional way.`},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });
    return {professionalPhotoDataUri: media!.url!};
  }
);
