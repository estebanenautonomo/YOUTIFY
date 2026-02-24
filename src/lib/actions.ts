
'use server';

import { suggestVideoCategories } from '@/ai/flows/ai-suggest-video-categories';

export async function getCategories(title: string, description: string) {
  if (!title && !description) {
    return { success: false, categories: null, error: 'Title and description are empty.' };
  }
  try {
    const result = await suggestVideoCategories({ title, description });
    return { success: true, categories: result.categories, error: null };
  } catch (error) {
    console.error('AI categorization failed:', error);
    return { success: false, categories: null, error: 'Failed to generate categories.' };
  }
}
