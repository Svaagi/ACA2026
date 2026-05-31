import { useEffect, useState } from 'react';

import { Recipe } from '../../../types';
import { fetchRecipeById } from '../api';
import { UseRecipeDetailResult } from '../types';

export const useRecipeDetail = (id: string): UseRecipeDetailResult => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    setError(null);

    fetchRecipeById(id)
      .then((result) => {
        if (!isActive) {
          return;
        }
        setRecipe(result);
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
  }, [id]);

  return { recipe, isLoading, error };
};
