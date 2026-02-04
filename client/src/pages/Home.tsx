import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { Stats } from '../components/sections/Stats';
import { FeatureSplit } from '../components/sections/FeatureSplit';
import { Methodology } from '../components/sections/Methodology';
import { GlobalImpact } from '../components/sections/GlobalImpact';
import { Pricing } from '../components/sections/Pricing';
import { Testimonials } from '../components/sections/Testimonials';

export const Home = () => {
    return (
        <div className="home">
            <Header />
            <main>
                <Hero />
                <Stats />
                <FeatureSplit />
                <Methodology />
                <GlobalImpact />
                <Pricing />
                <Testimonials />
            </main>
            <Footer />
        </div>
    );
};
