import useSWR from 'swr';

export default function useFetch<T = any>(url: string) {
  const fetcher = async (input: string) => {
    const res = await fetch(input);
    if (!res.ok) {
      throw new Error('Fetch error');
    }
    return res.json();
  };
  const { data, error, isValidating, mutate } = useSWR<T>(url, fetcher);
  return { data, error, isLoading: !data && !error, mutate, isValidating };
}
