import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import CyberButton from '@/shared/ui/CyberButton';
import ErrorScreen from './ErrorScreen';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { sitemapPaths } from '@/shared/config/seo';
import { suggestRoute } from '@/shared/lib/suggestRoute';

const shown = (path) => (path.length > 60 ? `${path.slice(0, 57)}...` : path);

// Says which address does not exist and offers the closest real page.
const NotFound = () => {
    useDocumentMeta({ title: 'Page not found', noindex: true });
    const { pathname } = useLocation();
    const guess = suggestRoute(pathname, sitemapPaths);
    return (
        <ErrorScreen
            code="404"
            heading="Page not found"
            text={`There is nothing at ${shown(pathname)}. The address may be misspelled, or the page has moved.`}
            actions={
                <>
                    {guess && <Link to={guess}><CyberButton variant="primary">Did you mean {guess}?</CyberButton></Link>}
                    <Link to="/"><CyberButton variant={guess ? 'secondary' : 'primary'}>Back to home</CyberButton></Link>
                </>
            }
        />
    );
};

export default NotFound;
