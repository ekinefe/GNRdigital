import React from 'react';
import { Link } from 'react-router-dom';
import CyberButton from '@/shared/ui/CyberButton';
import ErrorScreen from './ErrorScreen';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';

const Unauthorized = () => {
    useDocumentMeta({ title: 'No access', noindex: true });
    return (
        <ErrorScreen
            code="403"
            heading="This page is private"
            text="You need to be signed in as the owner to see it."
            actions={<Link to="/"><CyberButton variant="primary">Back to home</CyberButton></Link>}
        />
    );
};

export default Unauthorized;
