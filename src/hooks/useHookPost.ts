import { useState } from 'react';

export const useHookPost = (url: string) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [data, setData] = useState<any>(null);
    const authToken = '';

    const performPost = async (payload: any) => {
        setLoading(true);
        setError(null);
        setData(null);
        try {
            const res = await fetch('https://internal.europe-west1.talon.one/'+url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `ApiKey-v1 ${authToken}` 
                },
                body: JSON.stringify(payload),
            });
            const response = await res.json();
            setData(response);
        } catch (err: any) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };
    return { performPost, loading, error, data };
};
