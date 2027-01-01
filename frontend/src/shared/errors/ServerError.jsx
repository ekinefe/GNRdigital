import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import CyberButton from '@/shared/ui/CyberButton';
import ErrorScreen from './ErrorScreen';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';

const RETRY_KEY = 'gnrdigital:auto-retried';

const reload = () => window.location.reload();

const ServerError = () => {
    useDocumentMeta({ title: 'Something went wrong', noindex: true });

    // Retry on its own once per session; a second failure stays put so a persistent error cannot reload forever.
    const autoRetry = useMemo(() => {
        try {
            if (sessionStorage.getItem(RETRY_KEY)) return undefined;
            return {
                seconds: 15,
                onRetry: () => {
                    sessionStorage.setItem(RETRY_KEY, '1');
                    reload();
                },
            };
        } catch {
            return undefined;
        }
    }, []);

    return (
        <ErrorScreen
            code="500"
            heading="Something went wrong"
            text="The page could not be shown. Reload it, and if it happens again, please write to me."
            autoRetry={autoRetry}
            actions={
                <>
                    <CyberButton type="button" variant="primary" icon={RefreshCw} onClick={reload}>Reload the page</CyberButton>
                    <Link to="/"><CyberButton variant="secondary">Back to home</CyberButton></Link>
                </>
            }
        />
    );
};

export default ServerError;
