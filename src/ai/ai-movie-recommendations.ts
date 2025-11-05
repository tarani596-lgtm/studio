'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered movie recommendations based on user preferences.
 *
 * - `getAiMovieRecommendations` - A function that takes user preferences and returns a list of recommended movies.
 * - `AiMovieRecommendationsInput` - The input type for the `getAiMovieRecommendations` function.
 * - `AiMovieRecommendationsOutput` - The return type for the `getAiMovieRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiMovieRecommendationsInputSchema = z.object({
  viewingHistory: z
    .string()
    .describe('A summary of the user\'s viewing history and preferences.'),
  availableMovies: z
    .string()
    .describe('A list of available movies with genres and descriptions.'),
});
export type AiMovieRecommendationsInput = z.infer<
  typeof AiMovieRecommendationsInputSchema
>;

const AiMovieRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of movie recommendations based on viewing history.'),
});
export type AiMovieRecommendationsOutput = z.infer<
  typeof AiMovieRecommendationsOutputSchema
>;

export async function getAiMovieRecommendations(
  input: AiMovieRecommendationsInput
): Promise<AiMovieRecommendationsOutput> {
  return aiMovieRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMovieRecommendationsPrompt',
  input: {schema: AiMovieRecommendationsInputSchema},
  output: {schema: AiMovieRecommendationsOutputSchema},
  prompt: `You are a movie expert. Given the following viewing history and a list of available movies, recommend movies that the user might enjoy.

Viewing History: {{{viewingHistory}}}

Available Movies: {{{availableMovies}}}

Recommendations:`,
});

const aiMovieRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiMovieRecommendationsFlow',
    inputSchema: AiMovieRecommendationsInputSchema,
    outputSchema: AiMovieRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
