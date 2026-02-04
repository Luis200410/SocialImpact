import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { SolutionsHero } from '../components/sections/solutions/SolutionsHero';
import { SolutionsValue } from '../components/sections/solutions/SolutionsValue';
import { SolutionsMethodology } from '../components/sections/solutions/SolutionsMethodology';
import { DataTraceability } from '../components/sections/solutions/DataTraceability';
import { Testimonials } from '../components/sections/Testimonials';

export const Solutions = () => {
    return (
        <div className="solutions">
            <Header />
            <main>
                <SolutionsHero />
                {/* Partners Strip can be a small inline section or component */}
                <div style={{ padding: '40px 0', borderBottom: '1px solid #eee', textAlign: 'center' }}>
                    <div className="container" style={{ display: 'flex', justifyContent: 'space-around', opacity: 0.5, filter: 'grayscale(100%)' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>GlobalAid</span>
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>FutureCities</span>
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>EduTech</span>
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>SocialPulse</span>
                    </div>
                </div>
                <SolutionsValue />
                <SolutionsMethodology />
                <DataTraceability />
                <Testimonials />
                <div style={{ backgroundColor: '#1A1A2E', padding: '80px 0', textAlign: 'center', color: 'white' }}>
                    <div className="container">
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>¿Listo para generar impacto?</h2>
                        <p style={{ marginBottom: '32px', color: '#ccc' }}>Únete a la comunidad de innovadores sociales más grande de la región</p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                            <button style={{ backgroundColor: '#F37D30', color: 'white', padding: '12px 32px', borderRadius: '50px', border: 'none', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Comienza Ahora</button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};
