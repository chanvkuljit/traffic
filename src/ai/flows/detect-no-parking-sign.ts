'use server';
/**
 * @fileOverview Detects the presence of a 'No Parking' sign in an image.
 *
 * - detectNoParkingSign - A function that detects 'No Parking' signs in images.
 * - DetectNoParkingSignInput - The input type for the detectNoParkingSign function.
 * - DetectNoParkingSignOutput - The return type for the detectNoParkingSign function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectNoParkingSignInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a potential parking violation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectNoParkingSignInput = z.infer<typeof DetectNoParkingSignInputSchema>;

const DetectNoParkingSignOutputSchema = z.object({
  hasNoParkingSign: z
    .boolean()
    .describe('Whether or not the image contains a no parking sign.'),
});
export type DetectNoParkingSignOutput = z.infer<typeof DetectNoParkingSignOutputSchema>;

export async function detectNoParkingSign(
  input: DetectNoParkingSignInput
): Promise<DetectNoParkingSignOutput> {
  return detectNoParkingSignFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectNoParkingSignPrompt',
  input: {schema: DetectNoParkingSignInputSchema},
  output: {schema: DetectNoParkingSignOutputSchema},
  prompt: `You are an AI assistant specializing in identifying traffic signs in images.

  Analyze the provided image and determine if it contains a 'No Parking' sign.  Return true if there is a no parking sign, false otherwise.

  Image: {{media url=photoDataUri}}`,
});

const detectNoParkingSignFlow = ai.defineFlow(
  {
    name: 'detectNoParkingSignFlow',
    inputSchema: DetectNoParkingSignInputSchema,
    outputSchema: DetectNoParkingSignOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
