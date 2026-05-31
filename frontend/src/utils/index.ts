export const buildQueryString = (
  params: Record<string, string | number>,
): string => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    searchParams.append(key, String(value));
  });
  return searchParams.toString();
};

export const requestJson = async <ResultType>(
  url: string,
): Promise<ResultType> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return (await response.json()) as ResultType;
};
