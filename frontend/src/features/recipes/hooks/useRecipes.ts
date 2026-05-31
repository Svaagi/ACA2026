import { useEffect, useState } from 'react';

import { PageInfo, Recipe } from '../../../types';
import { fetchRecipes } from '../api';
import { UseRecipesResult } from '../types';

export const useRecipes = (
  page: number,
  pageSize: number,
): UseRecipesResult => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    setError(null);

    fetchRecipes(page, pageSize)
      .then((result) => {
        if (!isActive) {
          return;
        }
        setRecipes(result.itemList);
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

  return { recipes, pageInfo, isLoading, error };
};
