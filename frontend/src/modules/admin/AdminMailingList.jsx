import React, { useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import CyberButton from '@/shared/ui/CyberButton';
import LoadingLine from '@/shared/animations/LoadingLine';
import { adminFetch } from './api';

const day = (seconds) => new Date(seconds * 1000).toLocaleDateString('en-GB', { dateStyle: 'medium' });

// People who ticked "you may email me" on a form (GNR-198). The site sends no email itself; this is only the list.
const AdminMailingList = () => {
    const [state, setState] = useState({ status: 'loading', consents: [] });
    const [confirming, setConfirming] = useState(null);
    const [problem, setProblem] = useState('');

    const load = useCallback(async () => {
        const res = await adminFetch('/api/admin/consents');
        if (res.ok && Array.isArray(res.data?.consents)) setState({ status: 'ready', consents: res.data.consents });
        else setState({ status: 'error', consents: [] });
    }, []);
    useEffect(() => { load(); }, [load]);

    const remove = async (id) => {
        setProblem('');
        const res = await adminFetch(`/api/admin/consents/${id}`, { method: 'POST', body: { action: 'delete' } });
        if (!res.ok) setProblem(res.status === 401 ? 'You were signed out. Reload the page and sign in again.' : 'That did not work. Try again.');
        setConfirming(null);
        await load();
    };

    if (state.status === 'loading') return <LoadingLine>Loading the list...</LoadingLine>;
    if (state.status === 'error') return <p role="alert" className="font-mono text-cyber-offline">Could not load the list. The database may not be set up yet (docs/database.md).</p>;

    return (
        <section aria-labelledby="mailing-title" className="space-y-4">
            <h2 id="mailing-title" className="font-mono text-xl text-white">Mailing list <span className="text-cyber-muted text-sm">({state.consents.length})</span></h2>
            <p className="font-mono text-sm text-cyber-muted max-w-3xl">These people ticked the box that lets you email them. Write only to them, say in each email how to stop, and put several addresses in BCC. Remove anyone who asks. An entry disappears by itself after 12 months.</p>
            {problem && <p role="alert" className="font-mono text-sm text-cyber-offline">{problem}</p>}
            {state.consents.length === 0 ? (
                <p className="font-mono text-cyber-muted">Nobody yet. People appear here when they tick the box on the contact form.</p>
            ) : (
                <ul className="divide-y divide-cyber-border border border-cyber-border">
                    {state.consents.map((c) => (
                        <li key={c.id} className="px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
                            <div className="flex-1 min-w-0 space-y-1">
                                <p className="text-white [overflow-wrap:anywhere]">{c.name} <a href={`mailto:${c.email}`} className="ml-2 text-cyber-cyan hover:underline">{c.email}</a></p>
                                <p className="text-xs text-cyber-muted">Agreed on {day(c.createdAt)}, until {day(c.until)}: “{c.wording}”</p>
                            </div>
                            {confirming === c.id ? (
                                <span className="flex flex-wrap items-center gap-3 text-cyber-muted">
                                    Remove this person?
                                    <CyberButton variant="alert" onClick={() => remove(c.id)}>Yes, remove</CyberButton>
                                    <CyberButton variant="ghost" onClick={() => setConfirming(null)}>Keep</CyberButton>
                                </span>
                            ) : (
                                <CyberButton variant="ghost" icon={Trash2} aria-label={`Remove ${c.email}`} onClick={() => setConfirming(c.id)}>Remove</CyberButton>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default AdminMailingList;
