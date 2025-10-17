'use server';

/**
 * @fileOverview Suggests rad color effects for a photograph to enhance its visual appeal.
 *
 * - suggestRadColors - A function that suggests rad color effects for a photograph.
 * - SuggestRadColorsInput - The input type for the suggestRadColors function.
 * - SuggestRadColorsOutput - The return type for the suggestRadColors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRadColorsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' /* example: data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w+gYQJgJwMQQAQYGBgYAAAAAP//Z8AY1P/1fAAAAAElFTkSuQmCC */
    ),
});
export type SuggestRadColorsInput = z.infer<typeof SuggestRadColorsInputSchema>;

const SuggestRadColorsOutputSchema = z.object({
  shouldApplyRadColors: z
    .boolean()
    .describe(
      'Whether or not rad colors should be applied to the photo. Rad colors are vibrant and pleasing, and the effect should not dominate the subject in the photograph.'
    ),
  suggestedColors: z
    .array(z.string())
    .describe('Suggested rad colors to apply to the photo, in hex format.'),
  reason: z
    .string()
    .describe(
      'The reasoning behind the suggestion of whether or not to apply rad colors.'
    ),
});
export type SuggestRadColorsOutput = z.infer<typeof SuggestRadColorsOutputSchema>;

export async function suggestRadColors(
  input: SuggestRadColorsInput
): Promise<SuggestRadColorsOutput> {
  return suggestRadColorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRadColorsPrompt',
  input: {schema: SuggestRadColorsInputSchema},
  output: {schema: SuggestRadColorsOutputSchema},
  prompt: `You are a photography expert specializing in color theory and image enhancement.

You are given a photo and you must determine whether or not to apply rad colors to the photo.

Rad colors are vibrant and pleasing, and the effect should not dominate the subject in the photograph. You should provide the reasoning for your suggestion.

If you determine that rad colors should be applied, you should suggest a few hex color codes that would enhance the photo.

Photo: {{media url=photoDataUri}}
`,
});

const suggestRadColorsFlow = ai.defineFlow(
  {
    name: 'suggestRadColorsFlow',
    inputSchema: SuggestRadColorsInputSchema,
    outputSchema: SuggestRadColorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
