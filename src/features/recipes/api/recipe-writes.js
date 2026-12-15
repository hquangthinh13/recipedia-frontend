import api from '@/lib/api';

const multipart = { headers: { 'Content-Type': 'multipart/form-data' } };

/**
 * @param {Pick<import('zod').output<typeof import('../schemas/recipe-form-schema').EditRecipeFormSchema>, 'title' | 'cookingTime' | 'dishType' | 'ingredients' | 'instructions'>} values
 * @param {File | null} image
 * @param {string} [remixNote]
 */
function recipeFormData(values, image, remixNote) {
  const data = new FormData();
  data.append('title', String(values.title));
  data.append('cookingTime', String(values.cookingTime));
  data.append('dishType', String(values.dishType));
  data.append('ingredients', String(JSON.stringify(values.ingredients)));
  data.append('instructions', String(values.instructions));
  if (remixNote?.trim()) data.append('remixNote', remixNote.trim());
  if (image) data.append('coverImage', image);
  return data;
}

export function createRecipe(values, image) {
  return api.post('/recipes/', recipeFormData(values, image), multipart);
}

export function remixRecipe(parentId, values, image) {
  return api.post(
    `/recipes/${parentId}/remix`,
    recipeFormData(values, image, values.remixNote),
    multipart,
  );
}

export function updateRecipe(recipeId, values, image) {
  return api.put(`/recipes/${recipeId}`, recipeFormData(values, image), multipart);
}

export function deleteRecipe(id) {
  return api.delete(`/recipes/${id}`);
}

export function toggleRecipeFavorite(id) {
  return api.post(`/recipes/${id}/favorite`);
}

export function toggleRecipeLike(id) {
  return api.post(`/recipes/${id}/like`);
}

export function postRecipeComment(id, text, token) {
  return api.post(`/recipes/${id}/comments`, { text }, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function deleteRecipeComment(id, commentId, token) {
  return api.delete(`/recipes/${id}/comments/${commentId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
