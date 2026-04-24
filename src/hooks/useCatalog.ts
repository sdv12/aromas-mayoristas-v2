import { useMemo, useState, useEffect } from 'react';
import { Product } from '@/types/product';

const PAGE_SIZE = 12;

export function useCatalog(products: Product[]) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todos');
  const [page, setPage] = useState(1);

  // Resetear a página 1 cuando cambia el filtro o búsqueda
  useEffect(() => {
    setPage(1);
  }, [search, category]);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === 'Todos' || product.category === category;

      return matchSearch && matchCategory;
    });
  }, [products, search, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return {
    search,
    setSearch,
    category,
    setCategory,
    filtered: paginated,
    totalResults: filtered.length,
    page,
    setPage,
    totalPages,
  };
}
