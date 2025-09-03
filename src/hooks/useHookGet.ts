import { useState, useEffect } from 'react';

// Define the shape of the data returned by the hook
interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function useHookGet<T>(url: string): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const authToken = '';

  useEffect(() => {
    // If there is no URL or auth token, we can't fetch anything.
    if (!url || !authToken) {
      setLoading(false);
      return;
    }

    const abortController = new AbortController();
    const signal = abortController.signal;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('https://internal.europe-west1.talon.one/'+url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `ApiKey-v1 ${authToken}` 
          },

        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json() as T;
        setData(result);
        
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'An unknown error occurred.');
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    // Cleanup function to abort the fetch request if the component unmounts
    return () => {
      abortController.abort();
    };
  }, [url, authToken]); // Re-run the effect if the URL or auth token changes

  return { data, loading, error };
}

export default useHookGet;
