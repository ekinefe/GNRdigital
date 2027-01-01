import React, { useEffect, useState } from 'react';

// One layout for the error pages (404, 500, later 403).
//   code           the error number ("404")
//   heading        what happened, in a few words
//   text           what to do next, in one or two sentences
//   actions        buttons/links shown at the bottom
//   autoRetry      { seconds, onRetry } -> counts down and calls onRetry; any key press, click or
//                  touch cancels it so it never fires while you are reading or interacting
export default function ErrorScreen({ code, heading, text, actions, autoRetry }) {
    const [left, setLeft] = useState(autoRetry ? autoRetry.seconds : null);

    useEffect(() => {
        if (!autoRetry) return undefined;
        let cancelled = false;
        const cancel = () => { cancelled = true; setLeft(null); };
        const events = ['keydown', 'pointerdown', 'touchstart'];
        events.forEach((e) => window.addEventListener(e, cancel, { once: true }));
        const tick = setInterval(() => {
            if (cancelled) return clearInterval(tick);
            setLeft((n) => {
                if (n === null) return null;
                if (n <= 1) {
                    clearInterval(tick);
                    autoRetry.onRetry();
                    return null;
                }
                return n - 1;
            });
        }, 1000);
        return () => {
            clearInterval(tick);
            events.forEach((e) => window.removeEventListener(e, cancel));
        };
    }, [autoRetry]);

    return (
        <main id="main" className="min-h-screen bg-cyber-black text-cyber-text font-mono flex items-center px-4 md:px-10">
            <div className="w-full max-w-screen-2xl mx-auto">
                <p className="text-8xl md:text-9xl font-bold tracking-tighter leading-none text-cyber-pink">{code}</p>
                <h1 className="mt-8 text-3xl md:text-4xl font-bold text-white tracking-tight">{heading}</h1>
                {text && <p className="mt-4 max-w-2xl leading-relaxed [overflow-wrap:anywhere]">{text}</p>}
                {left !== null && <p role="status" className="mt-4 text-sm text-cyber-muted">Trying again in {left} seconds. Press any key to stop.</p>}
                <div className="mt-8 flex flex-wrap gap-4">{actions}</div>
            </div>
        </main>
    );
}
