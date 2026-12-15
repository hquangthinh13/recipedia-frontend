import { useEffect, useState } from 'react';
import { getRecipeListing } from '../api/recipe-reads';

export function useRecipeListing(query, pageSize) {
  const [cursor, setCursor] = useState({ query, page: 1 });
  const [recipes, setRecipes] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sentinel, loadMoreRef] = useState(null);
  const page = cursor.query === query ? cursor.page : 1;

  if (cursor.query !== query) {
    setCursor({ query, page: 1 });
    setRecipes([]);
    setHasMore(false);
    setLoading(true);
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const params = new URLSearchParams(query);
    params.set('limit', String(pageSize));
    params.set('page', String(page));
    getRecipeListing(params, signal)
      .then(({ data }) => {
        if (signal.aborted) return;
        const batch = data || [];
        setHasMore(batch.length === pageSize);
        setRecipes((previous) => (page === 1 ? batch : [...previous, ...batch]));
      })
      .catch((error) => {
        if (signal.aborted) return;
        setHasMore(false);
        console.error('Error fetching recipes:', error.code ?? error.name);
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [query, page, pageSize]);

  useEffect(() => {
    if (loading || !hasMore || !sentinel) return;
    let active = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!active || !entry.isIntersecting) return;
      active = false;
      observer.disconnect();
      setLoading(true);
      setCursor({ query, page: page + 1 });
    });
    observer.observe(sentinel);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [query, page, hasMore, loading, sentinel]);

  return {
    recipes,
    setRecipes,
    isLoading: loading && page === 1,
    isLoadingMore: loading && page > 1,
    loadMoreRef,
  };
}
