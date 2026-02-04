import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PricingHero } from '../components/sections/pricing/PricingHero';
import { PricingCards } from '../components/sections/pricing/PricingCards';
import { ComparisonTable } from '../components/sections/pricing/ComparisonTable';

export const PricingPage = () => {
    return (
        <div className="pricing">
            <Header />
            <main>
                <PricingHero />
                <PricingCards />
                <ComparisonTable />
            </main>
            <Footer />
        </div>
    );
};
