"use server";

import { suggestAppCategories } from "@/ai/flows/suggest-app-categories";

export async function getCategorySuggestions(description: string) {
  try {
    const result = await suggestAppCategories({ description });
    return { categories: result.categories };
  } catch (error) {
    console.error(error);
    return { error: "Failed to suggest categories. Please try again later." };
  }
}
