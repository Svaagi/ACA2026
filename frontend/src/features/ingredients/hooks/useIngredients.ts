import { useEffect, useState } from 'react';

import { Ingredient, PageInfo } from '../../../types';
import { fetchIngredients } from '../api';
import { UseIngredientsResult } from '../types';

export const useIngredients = (
  page: number,
  pageSize: number,
): UseIngredientsResult => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    setError(null);

    fetchIngredients(page, pageSize)
      .then((result) => {
        if (!isActive) {
          return;
        }
        setIngredients(result.itemList);
        setPageInfo(result.pageInfo);
      })
      .catch((caughtError: Error) => {
        if (!isActive) {
          return;
        }
        setError(caughtError.message);
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [page, pageSize]);

  return { ingredients, pageInfo, isLoading, error };
};
