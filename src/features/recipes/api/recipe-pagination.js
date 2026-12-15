import api from '@/lib/api';

function paginated(items, totalCount, totalPages, limit) {
  return {
    items,
    totalPages:
      typeof totalPages === 'number' ? totalPages : Math.max(1, Math.ceil(totalCount / limit)),
  };
}

export async function getRecipeComments(id, { page, limit, fallbackCount, signal }) {
  const { data } = await api.get('/recipes/' + id + '/comments', {
    params: { page, limit },
    signal,
  });
  const items = data?.comments || data?.data || [];
  const totalCount =
    typeof data?.totalCount === 'number'
      ? data.totalCount
      : typeof data?.total === 'number'
        ? data.total
        : (fallbackCount ?? items.length);
  return paginated(items, totalCount, data?.totalPages, limit);
}

export async function getRecipeRemixes(id, { page, limit, signal }) {
  const { data } = await api.get('/recipes/' + id + '/remixes', {
    params: { page, limit },
    signal,
  });
  const items = data.recipes || [];
  const totalCount = typeof data.total === 'number' ? data.total : items.length;
  return paginated(items, totalCount, data.totalPages, limit);
}
