// Pricing.jsx — Page component that assembles pricing cards with plan data.

import { useEffect, useMemo, useState } from 'react';
import PricingCard from '../components/PricingCard/PricingCard';

function Pricing() {
    const initialTheme = useMemo(() => {
        const stored = localStorage.getItem('theme');
        if (stored === 'light' || stored === 'dark') return stored;
        return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }, []);

    const [theme, setTheme] = useState(initialTheme);

    useEffect(() => {
        const isDark = theme === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const hobbyPlan = {
        title: 'Hobby',
        priceAmount: 'Free',
        pricePeriod: null,
        includesText: 'Includes:',
        features: ['No credit card required', 'Limited Agent requests', 'Limited Tab completions'],
        buttonText: 'Download',
        buttonVariant: 'secondary',
    };
    const proPlan = {
        title: 'Pro',
        priceAmount: '$20',
        pricePeriod: '/mo.',
        includesText: 'Everything in Hobby, plus:',
        features: [
            'Extended limits on Agent',
            'Unlimited Tab completions',
            'Background Agents',
            'Maximum context windows',
        ],
        buttonText: 'Get Pro',
        buttonVariant: 'primary',
    };

    return (
        <>
            <div className="fixed top-4 left-1/2 -translate-x-1/2 inline-flex items-center text-sm text-text-secondary bg-card px-4 py-2 rounded-lg shadow-sm">
                <strong className="text-text-primary mr-2.5">React App</strong>
                <span className="mr-2.5">— running with Vite + Tailwind Tokens</span>
                <button
                    type="button"
                    className="ml-auto rounded-full px-4 py-2 text-base font-medium cursor-pointer border-none transition-colors duration-200 bg-btn-secondary text-text-primary hover:bg-btn-secondary-hover"
                    onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                >
                    {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
            </div>

            <div className="flex gap-6 justify-center items-start">
                <PricingCard {...hobbyPlan} />
                <PricingCard {...proPlan} />
            </div>
        </>
    );
}

export default Pricing;
