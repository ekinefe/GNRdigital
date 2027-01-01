import React, { useEffect, useRef, useState } from 'react';
import { effectsReduced } from '@/shared/config/effects';

export const COUNT_MS = 1600;

// A number that counts up from zero, once, when it comes on screen: "80+" starts at "00+", so its width never changes.
// Decorative: put the real text next to it for screen readers. With reduced effects it shows the value at once.
const CountUp = ({ value, className = '' }) => {
    const digits = value.match(/\d+/)?.[0] ?? '';
    const still = !digits || effectsReduced() || typeof IntersectionObserver === 'undefined';
    const ref = useRef(null);
    const [shown, setShown] = useState(still ? Number(digits) : 0);

    useEffect(() => {
        if (still || !ref.current) return undefined;
        const target = Number(digits);
        let frame = 0;
        let start = null;
        const tick = (now) => {
            start ??= now;
            const done = effectsReduced() ? 1 : Math.min(1, (now - start) / COUNT_MS);
            setShown(Math.round(target * (1 - (1 - done) ** 3))); // fast first, slow at the end
            if (done < 1) frame = requestAnimationFrame(tick);
        };
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            frame = requestAnimationFrame(tick);
        }, { threshold: 0.6 });
        observer.observe(ref.current);
        return () => { observer.disconnect(); cancelAnimationFrame(frame); };
    }, [digits, still]);

    return <span ref={ref} className={className}>{digits ? value.replace(digits, String(shown).padStart(digits.length, '0')) : value}</span>;
};

export default CountUp;
