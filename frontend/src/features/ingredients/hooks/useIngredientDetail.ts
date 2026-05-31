import { useEffect, useState } from 'react';

import { Ingredient } from '../../../types';
import { fetchIngredientById } from '../api';
import { UseIngredientDetailResult } from '../types';

export const useIngredientDetail = (
  id: string,
): UseIngredientDetailResult => {
  const [ingredient, setIngredient] = useState<Ingredient | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    setError(null);

    fetchIngredientById(id)
      .then((result) => {
        if (!isActive) {
          return;
        }
        setIngredient(result);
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

  return { ingredient, isLoading, error };
};
