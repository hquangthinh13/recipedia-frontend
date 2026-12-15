import api from '@/lib/api';

export function getTrendingRecipes(count) {
  return api.get(`/recipes/trending?n=${count}`);
}

export function getRecipe(id, config) {
  return api.get(`/recipes/${id}`, config);
}

export function getRecipeListing(params, signal) {
  return api.get('/recipes?' + params, { signal });
}

export function getRecipeSuggestions(query, signal) {
  return api.get('/recipes/suggest', { params: { q: query }, signal });
}
